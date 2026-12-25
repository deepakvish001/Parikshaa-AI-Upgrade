A bank has `n` key holders. Holder `i` has the code `v[i]`. To open the strong room, a team of exactly `k` holders is formed. The **master code** of a team is the bitwise XOR of the codes of its members.

**Add up the square of the master code over all possible teams of `k` holders.** Two teams are different if they have different holders, even when the codes match. Print the sum modulo `1000000007`.

Write the function `totalSquares(k, v)` (in Python and C: `total_squares`).
