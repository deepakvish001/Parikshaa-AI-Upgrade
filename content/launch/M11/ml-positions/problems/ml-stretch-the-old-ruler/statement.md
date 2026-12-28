A model marks positions by **turning pairs of channels**: channels $2j$ and $2j+1$ of a vector at position $p$ are turned by the angle $p \cdot w_j$, where $w_j = \text{base}^{-2j/d}$:

$$(a, b) \rightarrow (a\cos\theta - b\sin\theta,\ a\sin\theta + b\cos\theta), \quad \theta = p \cdot w_j$$

It was trained on texts of `old_len` tokens. Now it must read texts of `N` tokens. The slow pairs would reach angles they never met in training, so they are slowed down more. The fast pairs, which tell neighbours apart, are kept.

For one text let $s = \max(1, N / \text{old\_len})$ be its **stretch**. Pair $j$ made $r_j = \text{old\_len} \cdot w_j / (2\pi)$ full turns over a training text. Its share of "keep" is

$$t_j = \frac{\log(r_j / \text{slow})}{\log(\text{fast} / \text{slow})}, \quad \text{cut to the range 0 to 1}$$

and it is slowed down by the **factor** $f_j = s^{1 - t_j}$: the new speed is $w_j / f_j$. So a pair with $r_j \ge$ `fast` keeps its speed, one with $r_j \le$ `slow` is slowed by the full $s$, and the others lie between.

**Write `stretch_ruler(q, k, q_pos, k_pos, lengths, old_len, base, slow, fast)`** for a batch of `B` texts, each with **its own** length:

- `q` has shape `(B, nq, d)`, `k` has shape `(B, nk, d)`, both float64 and not turned yet.
- `q_pos` `(B, nq)` and `k_pos` `(B, nk)` are integer positions, `lengths` `(B,)` holds each text's `N`.

The score of query `i` with key `j` is the dot product of the two turned vectors divided by $\sqrt{d}$. Return two arrays:

1. `factors`, shape `(B, d/2)`: the $f_j$ of every text;
2. `change`, shape `(B, nq)`: for each query the largest **absolute** difference, over all `nk` keys, between the score with the new speeds and the score with the old speeds.

A batch can hold millions of pairs of a query and a key, so a Python loop over the pairs is too slow. Do not change the inputs. The program around your function reads the cases and prints both arrays.
