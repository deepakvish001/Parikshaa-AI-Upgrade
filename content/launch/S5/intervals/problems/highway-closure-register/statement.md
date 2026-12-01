On the national highway near Nagpur, the maintenance control room keeps a register of the road that is **closed**. Points on the road are measured in metres. A stretch `[l, r)` is the road from point `l` up to point `r`: point `l` is in it, point `r` is not.

Through the day, three kinds of lines are written in the register, one after another:

- `C l r`: the road `[l, r)` is **closed**. It does not matter if part of it was already closed.
- `O l r`: the road `[l, r)` is **opened** again. Any closed road inside it becomes open; closed road outside it stays closed. Part of `[l, r)` may already be open.
- `Q p`: a driver asks about point `p`. Is it closed, and if so, which closed stretch is it in?

Closed road that overlaps or **touches** forms one closed **stretch**: `[100, 250)` and `[250, 400)` closed together are one stretch `[100, 400)`. Opening `[150, 200)` inside it splits it into two stretches, `[100, 150)` and `[200, 400)`.

**After every `C` and every `O`, print the number of closed stretches and the total closed length. For every `Q p`, print the closed stretch `a b` that contains point `p`, or `-1` if point `p` is open.**

Write the function `closureRegister(ops)` (in Python: `closure_register`; in C: `close_road` and `open_road`, with the question answered in `main`) that gives one line per operation. Rebuilding the whole list of closed stretches for every line is too slow when there are `2 · 10^4` lines.
