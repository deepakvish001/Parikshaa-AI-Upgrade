Answer queries with multi-head attention when only a short row of `r` numbers is stored per word, instead of the keys and values of all `H` heads.

Two fixed matrices make the long rows from the stored row $c_s$ of word $s$:

$$k_s = c_s W_K, \qquad v_s = c_s W_V$$

The row $k_s$ has `H · d` numbers: the first `d` belong to head 0, the next `d` to head 1, and so on. The row $v_s$ has `H · e` numbers, cut in the same way.

Query $j$ is a row of `H · d` numbers, cut into heads like a key, and it hears only the **first** `seen[j]` words. In head $h$, with its parts $q$, $k_s$ and $v_s$ of the rows, the answer is

$$o_h = \sum_{s < \text{seen}_j} \frac{\exp(q \cdot k_s / \sqrt{d})}{\sum_{u < \text{seen}_j} \exp(q \cdot k_u / \sqrt{d})} \, v_s$$

The answers of heads 0, 1, … are put side by side in one row of `H · e` numbers.

**Write `latent_answers(C, WK, WV, H, Q, seen)`.** `C` has shape `(n, r)`, `WK` has shape `(r, H·d)`, `WV` has shape `(r, H·e)`, `Q` has shape `(m, H·d)`, and `seen` holds `m` whole numbers from 1 to `n`, in any order. **Return the answers**, shape `(m, H·e)`. The keys of all words do not fit in memory in the largest tests.
