Split books into as few piles as possible, taking them in the order they arrive. The `i`-th book has height `h[i]`.

- Each book, **in the order it arrives**, goes on the desk as a new pile or on top of a pile that already exists.
- A book may go on a pile only if it is **not taller** than the book now on top, so heights in a pile never rise from bottom to top.
- Books cannot be moved later.

**Find the fewest piles that can hold all the books.**

Write the function `minPiles(h)` (in Python and C: `min_piles`) that returns this number.
