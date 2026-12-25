Meher the goldsmith has `n` empty jewel caskets, and her shelf is too small for them. Each casket is a box with three side lengths, and it has `c` separate **trays** inside.

Casket A can be put into a tray of casket B if A can be turned so that **each** of its sides is **strictly smaller** than the matching side of B. A may be turned in any of the usual ways, with its sides staying parallel to the sides of B.

One tray holds at most one casket. A casket that sits in a tray may hold other caskets in its own trays. Only the sizes of a casket and the one holding it matter.

**Find the smallest number of caskets that stay on the shelf, not inside any other casket.**

Write the function `casketsOnShelf(n, c, box)` (in Python and C: `caskets_on_shelf`) that returns this number.
