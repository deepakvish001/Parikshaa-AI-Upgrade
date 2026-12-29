For each tree node whose best question is known, decide why to stop splitting, or whether to split.

Pile `i` is at `depth[i]` (top is 0), holds `rows[i]` bills with mixedness `mix[i]` (0 means all the same). Its question would send `left_rows[i]` bills left, the rest right, with mixedness `left_mix[i]` and `right_mix[i]`. The shop has `total` bills. With $n$, $n_L$, $n_R$ in the pile and its parts:

$$\text{fall} = \frac{n}{\text{total}} \left( \text{mix} - \frac{n_L}{n} \cdot \text{mix}_L - \frac{n_R}{n} \cdot \text{mix}_R \right)$$

Check **in this order**; the first true one is the reason:

1. `mix` is exactly 0;
2. depth is `max_depth` or more;
3. fewer than `min_rows` bills;
4. the smaller of the two parts has fewer than `min_part` bills;
5. `fall` is smaller than `min_fall`: stop only when `fall < min_fall - 1e-9`.

If none is true, the reason is 0 and the question is asked.

**Write `why_stop(depth, rows, left_rows, mix, left_mix, right_mix, total, max_depth, min_rows, min_part, min_fall)`.** The first six are 1-D arrays of length `m`, the rest single numbers. **Return two arrays** of length `m`: the reason (0 to 5) and the `fall` of **every** pile, stopped ones too. Do not change the inputs.
