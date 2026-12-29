Choose exactly `K` tunnels of a tree for coal belts so that the belts carry the most tonnes a day.

- There are `n` chambers. For `i = 2, ..., n`, tunnel `i` joins chamber `i` to chamber `p_i`, so they form a tree.
- **All `K` belts must be used**, each in its own tunnel. A tunnel holds at most one belt.
- A belt in tunnel `i` carries `w_i` tonnes a day.
- A belt uses one socket at **both** ends of its tunnel: one in chamber `i` and one in chamber `p_i`.
- Chamber `v` has only `b_v` sockets, so at most `b_v` belts may touch it.

**Return the largest total tonnes a day.** If there is no way to place exactly `K` belts, the answer is `-1`.

Write `mostCoal(n, K, up, sockets, tonnes)` (in Python and C: `most_coal`) that returns the answer.
