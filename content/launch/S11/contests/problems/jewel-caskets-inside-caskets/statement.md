`n` empty caskets are boxes with three side lengths, each with `c` separate **trays** inside. **Find the smallest number of caskets that stay on the shelf, not inside any other casket.**

- Casket A can go into a tray of casket B if A can be turned so that **each** of its sides is **strictly smaller** than the matching side of B. A may be turned in any usual way, with sides staying parallel to the sides of B.
- One tray holds at most one casket.
- A casket sitting in a tray may hold other caskets in its own trays.
- Only the sizes of a casket and the one holding it matter.

Write the function `casketsOnShelf(n, c, box)` (in Python and C: `caskets_on_shelf`) that returns this number.
