There are `n` branches and `m` one-way transfers: transfer `i` carries a bundle from branch `u` to branch `v`. **Find the fewest extra empty trips that let one van make all transfers in one closed round, and list them.**

- The van starts at some branch, each trip begins where the last one ended, and it returns to the start.
- Each listed transfer is driven exactly once.
- Extra trips may go from any branch to any other branch. Each extra trip you list is part of the round and is also used exactly once.
- A branch with no transfer does not have to be visited.

Write the function `addTrips(n, from, to)` (in Python and C: `add_trips`; in Python the arrays are `src` and `dst`) that returns the extra trips as pairs. In C it writes them into `first` and `second` and returns their number.
