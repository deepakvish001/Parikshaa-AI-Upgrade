An electricity board plans a network on `n` poles. Pole `1` is at the substation. The possible lines form a tree: every other pole `i` can be joined to pole `parent[i]` by `length[i]` metres of cable.

There are `m` orders in the order they arrived. Order `j` asks for pole `request[j]` to be joined. Several orders may name the same pole.

The board takes one **block of neighbouring orders** and lays just enough of these lines that all poles named in the block are connected to **each other**. They do not have to reach the substation. The cable laid must be at most `budget` metres.

**Find the largest number of orders a block can have, and the first position of such a block.** If several blocks have that size, take the one that starts earliest. Positions start from `1`.

Write the function `longestRun(n, parent, length, budget, request)` (in Python and C: `longest_run`) that returns the size and the start.
