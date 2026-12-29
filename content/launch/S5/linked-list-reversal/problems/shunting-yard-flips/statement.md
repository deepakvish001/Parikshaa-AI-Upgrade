A rake of `n` coaches is a linked list. Apply moves to it, each with three numbers `l`, `r`, `p`. **For each rake, do all its moves in order and print the coaches from front to back.**

1. **Cut** the coaches at places `l` to `r` (counted from the front, from `1`) out as one piece; the rest closes up.
2. **Turn** the piece around: its last coach becomes its first.
3. **Couple** it **after the `p`-th coach of the rake that is left**; `p = 0` puts it at the very front.

`p` is counted after the piece is cut out, so `0 ≤ p ≤ n − (r − l + 1)`.

For example, `4 1 6 2 5 3` with `l = 2`, `r = 4`, `p = 3`: the piece `1 6 2` turns into `2 6 1`, the rest is `4 5 3`, and the result is `4 5 3 2 6 1`.

Coaches are numbered `1` to `n`; `h` is at the front, and `next[i]` is behind `i`, or `0` if `i` is last.

Write a function `shunt(nxt, l, r, p)` that does one move by **changing links only**. Use slot `0` of `nxt` as a dummy in front of the rake: `nxt[0]` is always the front coach. Do not copy the coaches into an array. You may build real nodes instead.

> **Note:** A rake can have `2000` coaches and `2000` moves. One move may walk along the rake a few times, but fetching every coach again from the front is too slow.
