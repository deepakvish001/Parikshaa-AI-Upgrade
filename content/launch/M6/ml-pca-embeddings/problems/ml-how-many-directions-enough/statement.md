From singular values, find the fewest principal components whose variance shares reach `percent`.

A centred table of $n$ days and $d$ columns has singular values $s_1 \ge s_2 \ge \dots \ge s_r$, $r = \min(n, d)$.

$$v_j = \frac{s_j^2}{n - 1} \qquad p_j = \frac{v_j}{v_1 + v_2 + \dots + v_r}$$

Take patterns from the strongest until the shares **together reach** `percent` out of 100; a sum at least `percent / 100 - 1e-9` counts as reached. Keeping $k$ patterns stores $k$ numbers per day, $k$ per column and the $d$ averages.

**Write `keep_enough(s, n, d, percent)`.** `s` is a 1-D float array of length $r$. **Return four things:** the variances, the shares, the number $k$, and how many numbers are stored. If every singular value is 0, all shares are 0 and $k$ is 0.
