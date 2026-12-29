**Find the smallest number of moves that sorts a shelf, and print one list of moves of that length.**

- A shelf has `n` places. It holds `n − 1` boxes numbered `1` to `n − 1`, and one place is empty.
- In one **move** you pick up any box and put it into the empty place. The place you took it from becomes empty.
- At the end, box `i` must be in place `i` for every `i`, and place `n` must be empty.
- A move is given by the place of the box that is picked up.

Write the function `tidyShelf(n, shelf)` (in Python and C: `tidy_shelf`) that returns the list of places.
