Saturday practice at the Shivaji Park ground. The coach has the team's batting order, but only as a chain: each player knows who bats **right after** them. Players are numbered `1` to `n`, and each has a registration number. The player numbers are only labels: the order can be stored in any way.

`h` is the opening batter. For every player `i`, `next[i]` is the player who bats right after `i`, or `0` if `i` bats last.

There are two practice nets. The coach sends the **first half** of the batting order to net 1 and the **second half** to net 2, each half in its batting order. When the team has an odd number of players, the first half gets the extra player, so net 1 gets `(n + 1) / 2` players.

**For each team, print two lines: the registration numbers of the first half, then of the second half (or `empty` if the second half has no player).**

Write a function `splitHalves(nxt, head)` that **cuts** the batting order into the two halves by changing one `next` link, and returns the first player of the second half (`0` if it is empty). Walk the order **once**, without counting it first, and use `O(1)` extra memory. You may build real nodes with pointers or references, or work on the arrays as the input gives them; in the array way an index plays the role of a pointer and `0` plays the role of `nullptr` / `null`.

> **Note:** For `n = 6` the halves are 3 and 3; for `n = 7` they are 4 and 3; for `n = 1` they are 1 and 0.
