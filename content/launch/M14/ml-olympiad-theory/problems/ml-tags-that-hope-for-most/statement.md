A radio station tags every new song. There are `n` possible tags, and for this song tag `i` is **right** with chance `p[i]`, independently of the other tags. The station sends a set $S$ of tags, any size from 0 to `n`. Only then listeners say which tags are right.

Let $T$ be the number of sent tags that are right, $Y$ the number of all right tags, sent or not, and $|S|$ the number sent. The score is

$$F = \frac{(1 + \beta^2) \, T}{\beta^2 \, Y + |S|}$$

and $F = 1$ when nothing was sent and nothing is right. $\beta > 0$ says how much a missed tag hurts against a wrong one; with $\beta = 1$ this is F1.

**Write `choose_tags(p, beta)`.** `p` is a 1-D float array of length `n`. Return two things: the largest value that the expected score $\mathbb{E}[F]$ can have over all sets the station can send, and an int64 array of length `n` with 1 for each tag of such a best set and 0 for the others. If several sets are best, any one of them is accepted. Do not change `p`.

The expectation is over the `n` independent tags, and must be exact, not simulated.
