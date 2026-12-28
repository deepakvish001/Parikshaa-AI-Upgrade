A model writes a text word by word. For every word it has read it should keep the keys and values of all `H` heads, but that store is far too big. So it keeps only a short row $c_s$ of `r` numbers for word $s$. Two fixed matrices make the long rows from it:

$$k_s = c_s W_K, \qquad v_s = c_s W_V$$

The row $k_s$ has `H · d` numbers: the first `d` belong to head 0, the next `d` to head 1, and so on. The row $v_s$ has `H · e` numbers, cut in the same way.

Now queries come in. Query $j$ is a row of `H · d` numbers, cut into heads like a key, and it hears only the **first** `seen[j]` words. In head $h$, with its parts $q$, $k_s$ and $v_s$ of the rows, the answer is

$$o_h = \sum_{s < \text{seen}_j} \frac{\exp(q \cdot k_s / \sqrt{d})}{\sum_{u < \text{seen}_j} \exp(q \cdot k_u / \sqrt{d})} \, v_s$$

The answers of heads 0, 1, … are put side by side in one row of `H · e` numbers.

**Write `latent_answers(C, WK, WV, H, Q, seen)`.** `C` has shape `(n, r)`, `WK` has shape `(r, H·d)`, `WV` has shape `(r, H·e)`, `Q` has shape `(m, H·d)`, and `seen` holds `m` whole numbers from 1 to `n`, in any order. Return the answers, shape `(m, H·e)`. The keys of all words do not fit in memory in the largest tests.
