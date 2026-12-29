You keep a record of the **closed** parts of a highway, measured in metres. Process operations that close road, open road, or ask about a point.

A stretch `[l, r)` is the road from point `l` up to point `r`: point `l` is in it, point `r` is not.

- `C l r`: the road `[l, r)` is **closed**. Part of it may already be closed.
- `O l r`: the road `[l, r)` is **opened** again. Closed road inside it becomes open; closed road outside it stays closed. Part of `[l, r)` may already be open.
- `Q p`: is point `p` closed, and if so, in which closed stretch?

Closed road that overlaps or **touches** forms one closed **stretch**: `[100, 250)` and `[250, 400)` are one stretch `[100, 400)`. Opening `[150, 200)` inside it splits it into `[100, 150)` and `[200, 400)`.

**After every `C` and every `O`, print the number of closed stretches and the total closed length. For every `Q p`, print the closed stretch `a b` that contains point `p`, or `-1` if point `p` is open.**

Write the function `closureRegister(ops)` (in Python: `closure_register`; in C: `close_road` and `open_road`, with the question answered in `main`) that gives one line per operation. Rebuilding the whole list of closed stretches for every line is too slow when there are `2 · 10^4` lines.
