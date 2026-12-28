Every token has a query feature row $f_t$ and a key feature row $g_t$, both with `d` **positive** numbers, and a value row $v_t$ with `e` numbers. The score of a query against a key is the plain dot product $f_t \cdot g_s$. Token $t$ hears itself and the tokens just before it, `w` tokens in all, or fewer at the start of the text:

$$o_t = \frac{\sum_{s \in W(t)} (f_t \cdot g_s) \, v_s}{\sum_{s \in W(t)} (f_t \cdot g_s)}, \qquad W(t) = \{s : t - w < s \le t, \ s \ge 0\}$$

The features lie anywhere from $10^{-9}$ to $10^{9}$, and one text may hold both ends. Still, every output has to be right to `0.000001`.

**Write `window_attention(F, G, V, w)`.** `F` and `G` have shape `(n, d)`, `V` has shape `(n, e)`. Return all outputs, shape `(n, e)`. In the largest tests `n` is 200000 and `w` is 100000, so going over the window again for each token is too slow.

**Where the numbers come from.** Small cases (`seed = 0`) carry their numbers in the input. In large cases the program around your function makes them from `seed`. It works out $u = ((i + 1)^2 \cdot (7919 \cdot j + 104729) + (i + 1) \cdot \text{seed}) \bmod 1000003$ for token $i$ and column $j$; the columns run through `F`, then `G`, then `V`. A number of `V` is $(u \bmod 2001) / 10 - 100$. A feature is $(1 + u \bmod 9) \cdot 10^{p}$, where $p$ is $\lfloor u / 9 \rfloor \bmod 18 - 9$ in `F` and $8 - \lfloor 18 i / n \rfloor$ in `G`. You need none of this to solve the problem.
