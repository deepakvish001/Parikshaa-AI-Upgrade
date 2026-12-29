Train many weight arrays, each with the settings of the first rule that matches it.

A rule is `(kind, value, rate, decay, beta)`. It matches an array when:

- `kind` is `"dim"`: the array has exactly `value` axes (an `int`). Shape `(5, 1)` has 2 axes.
- `kind` is `"start"`: the array's name starts with the text `value`.
- `kind` is `"end"`: the name ends with the text `value`.

Rules are tried from the top; the **first** match gives the array its group, the rule's index from 0. An array no rule matches is **frozen**: group `-1`, weights never change.

Step $s$ has a factor $f_s$ shared by all groups. For weights $w$, gradient $g$ and memory $m$ (zeros at first):

$$m \leftarrow \text{beta} \cdot m + g$$

$$w \leftarrow w - \text{rate} \cdot f_s \cdot (m + \text{decay} \cdot w)$$

The $w$ on the right is the weight before the step. Decay never enters $m$.

**Write `train_in_groups(params, grads, rules, factors)`.** `params` is a list of `(name, array)`, `grads[s][i]` is the gradient of array `i` at step `s`, with the same shape, and `factors` is a 1-D array, one number per step. Return two lists in the order of `params`: the group numbers and the final arrays. Do not change the inputs.
