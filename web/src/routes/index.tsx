/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { createFileRoute } from '@tanstack/react-router'
import { useEffect } from 'react'

/**
 * The app's `/` route is never the entry point for a direct visit — nginx
 * serves the static Fazita landing page at `location = /`. This SPA route is
 * only reached via in-app client-side navigation (logo/brand links, post-auth
 * redirects). Forcing a full-page load here bounces those back to the real
 * static landing page instead of rendering New-API's default homepage.
 *
 * Using useEffect (not beforeLoad) so it fires on real mount only, never on
 * TanStack's intent-based hover preloading.
 */
function LandingRedirect() {
  useEffect(() => {
    window.location.replace('/')
  }, [])
  return null
}

export const Route = createFileRoute('/')({
  component: LandingRedirect,
})
