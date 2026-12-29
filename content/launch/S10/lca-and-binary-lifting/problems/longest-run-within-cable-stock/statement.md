Find the longest block of neighbouring orders whose poles can all be connected with at most `budget` metres of cable.

`n` poles can be joined only along a tree: every pole `i` other than pole `1` can be joined to pole `parent[i]` by `length[i]` metres of cable.

There are `m` orders in the order they arrived. Order `j` asks for pole `request[j]`. Several orders may name the same pole.

For a block, just enough lines are laid that all poles named in it are connected to **each other**. They need not reach pole `1`.

**Return the largest number of orders a block can have, and the first position of such a block.** On a tie, take the earliest start. Positions start from `1`.

Write the function `longestRun(n, parent, length, budget, request)` (in Python and C: `longest_run`) that returns the size and the start.
