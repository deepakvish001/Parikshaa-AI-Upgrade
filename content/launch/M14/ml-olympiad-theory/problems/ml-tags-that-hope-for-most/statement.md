Choose which tags to send to get the largest expected F-score.

**Write `choose_tags(p, beta)`.** `p` is a 1-D float array of length `n`: tag `i` is **right** with chance `p[i]`, independently. You send a set $S$, any size from 0 to `n`, before knowing which are right.

With $T$ right tags sent, $Y$ all right tags (sent or not) and $|S|$ sent:

$$F = \frac{(1 + \beta^2) \, T}{\beta^2 \, Y + |S|}$$

and $F = 1$ when nothing was sent and nothing is right. $\beta > 0$; with $\beta = 1$ this is F1.

**Return the largest value of $\mathbb{E}[F]$ over all sets, and an int64 array of length `n`** with 1 for each tag of such a set, 0 otherwise. Any best set is accepted. The expectation is over all `n` tags and must be exact, not simulated. Do not change `p`.
