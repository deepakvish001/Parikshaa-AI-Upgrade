The coaching depot at Kazipet has its own small shunting yard. Every evening the depot in-charge, Lakshmi Reddy madam, rearranges the coaches of a rake before it goes for washing. The rake has `n` coaches numbered `1` to `n`, coupled in a line. `h` is the coach at the front, and for every coach `i`, `next[i]` is the coach coupled behind coach `i`, or `0` if coach `i` is the last.

The yard has a balloon loop, a track that turns a group of coaches around. So every move Lakshmi madam makes has three numbers `l`, `r` and `p`, and it goes like this:

1. **Cut.** The coaches at places `l` to `r` (counted from the front, starting at `1`) are uncoupled and pulled away as one piece. The coaches before and after the piece are coupled to each other, so the rest of the rake closes up.
2. **Turn.** The piece runs around the balloon loop and comes back **turned around**: its last coach is now its first.
3. **Couple.** The turned piece is coupled in **after the `p`-th coach of the rake that is left**. If `p = 0`, it goes at the very front.

`p` is always counted in the rake **after** the piece is cut out, so `0 ≤ p ≤ n − (r − l + 1)`.

For example, if the rake is `4 1 6 2 5 3` and the move is `l = 2`, `r = 4`, `p = 3`, the piece is `1 6 2`, the rake left is `4 5 3`, the turned piece is `2 6 1`, and the new rake is `4 5 3 2 6 1`.

You get several rakes, each with its moves. **For each rake, do all its moves in order and print the coaches from front to back.**

Write a function `shunt(nxt, l, r, p)` that does one move by **changing links only**. Use slot `0` of `nxt` as a dummy coach in front of the rake: `nxt[0]` is always the front coach. Do not copy the coaches into an array. You may build real nodes with pointers or references instead of the array.

> **Note:** A rake can have `2000` coaches and `2000` moves. One move may walk along the rake a few times, but a move that fetches every coach again from the front is too slow.
