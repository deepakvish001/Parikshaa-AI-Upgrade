A batting order is a linked list of `n` players. **Cut it into a first half and a second half, and print two lines for each team: the registration numbers of each half, in order** (or `empty` if the second half has no player). With odd `n` the first half gets the extra player, so it has `(n + 1) / 2`.

The first half goes to net 1 and the second half to net 2, each in batting order.

Players are numbered `1` to `n` as labels. `h` is the opening batter, and `next[i]` is the player right after `i`, or `0` if `i` bats last.

Write a function `splitHalves(nxt, head)` that **cuts** the list by changing one `next` link and returns the first player of the second half (`0` if it is empty). Walk the list **once**, without counting it first, with `O(1)` extra memory. You may build real nodes, or work on the arrays as given; in the array way an index plays the role of a pointer and `0` plays the role of `nullptr` / `null`.

> **Note:** For `n = 6` the halves are 3 and 3; for `n = 7` they are 4 and 3; for `n = 1` they are 1 and 0.
