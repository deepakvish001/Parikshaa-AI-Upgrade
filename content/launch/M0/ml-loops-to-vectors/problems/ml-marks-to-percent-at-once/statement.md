A class wrote a test, but not everyone got the same paper. Child number `i` got `got[i]` marks out of `out_of[i]`. The teacher wants a **percent** for every child, and then adds the same `bonus` to every percent. No percent may go above 100.

$$p_i = \min\left(100,\ 100 \cdot \frac{got_i}{out_i} + bonus\right)$$

Here $p_i$ is the final percent of child $i$, $got_i$ is `got[i]` and $out_i$ is `out_of[i]`.

**New word: elementwise.** An **array** is NumPy's list of numbers. When you do arithmetic on whole arrays, NumPy does it place by place, for all places together. That is called elementwise work, and you need no loop:

- `np.array([2, 5]) * 10` gives `[20, 50]`: one number meets every place.
- `np.array([6, 8]) / np.array([3, 2])` gives `[2, 4]`: first with first, second with second.

**Write `percent_marks(got, out_of, bonus)`.** `got` and `out_of` are arrays with `n` numbers each, and `bonus` is one number. Return an array with the `n` final percents, in the same order.

The program around your function reads the cases and prints the results.
