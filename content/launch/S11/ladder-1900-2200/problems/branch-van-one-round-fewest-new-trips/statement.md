A sari house has `n` branches. There are `m` one-way transfers to be made: transfer `i` carries a bundle from branch `u` to branch `v`. One van must make **all** of them in one closed round: it starts at some branch, drives trip after trip (each trip begins where the last one ended), and returns to the start. Each listed transfer is driven exactly once. The van may also make extra empty trips from any branch to any other branch.

**Find the fewest extra trips that make such a round possible, and list them.** A branch with no transfer does not have to be visited. An extra trip that is driven is part of the round, and it is also used exactly once.

Write the function `addTrips(n, from, to)` (in Python and C: `add_trips`; in Python the arrays are `src` and `dst`) that returns the extra trips as pairs. In C it writes them into `first` and `second` and returns their number.
