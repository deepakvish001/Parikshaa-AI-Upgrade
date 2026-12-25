A coal mine has `n` chambers. For `i = 2, ..., n`, tunnel `i` joins chamber `i` to chamber `p_i`, so the chambers form a tree.

The mine has bought `K` coal belts. The contract says that **all `K` belts must be put to work**, each in its own tunnel. A tunnel holds at most one belt. A belt in tunnel `i` carries `w_i` tonnes a day.

A belt takes power from **both** ends of its tunnel: it uses one socket in chamber `i` and one socket in chamber `p_i`. Chamber `v` has only `b_v` sockets, so at most `b_v` belts may touch it.

**Choose the `K` tunnels so that the belts carry as many tonnes a day as possible.** If there is no way to place exactly `K` belts, the answer is `-1`.

Write the function `mostCoal(n, K, up, sockets, tonnes)` (in Python and C: `most_coal`) that returns the answer.
