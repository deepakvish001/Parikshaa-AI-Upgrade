Compute linear attention over a window: itself and earlier tokens, `w` in all.

Token $t$ has `d` **positive** query features $f_t$, `d` positive key features $g_t$ and a value row $v_t$ of `e` numbers. The score is $f_t \cdot g_s$:

$$o_t = \frac{\sum_{s \in W(t)} (f_t \cdot g_s) \, v_s}{\sum_{s \in W(t)} (f_t \cdot g_s)}, \qquad W(t) = \{s : t - w < s \le t, \ s \ge 0\}$$

Features range from $10^{-9}$ to $10^{9}$, even within one text, yet outputs must be right to `0.000002`.

**Write `window_attention(F, G, V, w)`.** `F` and `G` have shape `(n, d)`, `V` has shape `(n, e)`. **Return all outputs**, shape `(n, e)`. Largest tests: `n` 200000 and `w` 100000, so rescanning the window is too slow.

**Input numbers (not needed to solve).** Small cases (`seed = 0`) give them in the input. Large ones make them from `seed`: $u = ((i + 1)^2 \cdot (7919 \cdot j + 104729) + (i + 1) \cdot \text{seed}) \bmod 1000003$ for token $i$, column $j$; columns run through `F`, then `G`, then `V`. A number of `V` is $(u \bmod 2001) / 10 - 100$. A feature is $(1 + u \bmod 9) \cdot 10^{p}$, where $p$ is $\lfloor u / 9 \rfloor \bmod 18 - 9$ in `F` and $8 - \lfloor 18 i / n \rfloor$ in `G`.
