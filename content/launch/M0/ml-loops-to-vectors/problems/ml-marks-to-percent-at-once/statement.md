Turn each child's marks into a percent, add a bonus, and cap it at 100.

Child `i` got `got[i]` marks out of `out_of[i]`. The final percent is

$$p_i = \min\left(100,\ 100 \cdot \frac{got_i}{out_i} + bonus\right)$$

where $got_i$ is `got[i]` and $out_i$ is `out_of[i]`.

**New word: elementwise.** When you do arithmetic on whole NumPy **arrays**, it happens place by place, so you need no loop:

- `np.array([2, 5]) * 10` gives `[20, 50]`.
- `np.array([6, 8]) / np.array([3, 2])` gives `[2, 4]`.

**Write `percent_marks(got, out_of, bonus)`.** `got` and `out_of` are arrays with `n` numbers each, and `bonus` is one number.

**Return an array with the `n` final percents, in the same order.** The surrounding program reads the cases and prints the results.
