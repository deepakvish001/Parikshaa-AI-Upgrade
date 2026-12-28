A new tiffin kitchen writes down its orders. At time `x` (in weeks) it had `y` orders. The owner believes in the curve

$$m(x) = c + a \, e^{b x}$$

and wants the numbers `a`, `b`, `c` that make the **miss** $C = \sum_i (m(x_i) - y_i)^2$ small. Big jumps are quick but may land in a worse place, so a number `damp` holds the jumps back.

Let $p = (a, b, c)$, let $r$ be the column of $m(x_i) - y_i$, and let $J$ be the table with one row per reading and three columns: the slopes of $m(x_i)$ with respect to `a`, `b`, `c`. One **try** does this:

1. Find the jump $s$ from $(J^\top J + \text{damp} \cdot I) \, s = -J^\top r$.
2. If the curve were straight in $p$, the miss after the jump would be $\|r + J s\|^2$. So the promised drop is $q = C - \|r + J s\|^2$. If $q \le 10^{-8} (1 + C)$, stop at once: this try changes nothing.
3. Work out the true miss at $p + s$. The try is **good** when that miss is a finite number and the true drop is at least $0.1 \, q$.
4. After a good try, $p$ becomes $p + s$ and `damp` becomes `damp / 3`, but never less than `0.0001`. After any other try, $p$ stays where it was and `damp` becomes `4 * damp`.

**Write `careful_fit(x, y, start, damp, tries)`.** `x` and `y` are float arrays of shape `(n,)`, `start` is a float array with `a, b, c`. Make at most `tries` tries. Return three things: the last $p$ as an array of shape `(3,)`, its miss $C$, and the last `damp`. Do not change the inputs.

An $e^{bx}$ too large for a float counts as not finite. There may be fewer readings than unknowns, all `x` may be equal, and `a` may start at 0.
