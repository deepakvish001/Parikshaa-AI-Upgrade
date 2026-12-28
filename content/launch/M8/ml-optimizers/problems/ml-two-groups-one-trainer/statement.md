A model has many arrays of weights, and they should not all be trained alike. Bias arrays are often not shrunk, and a new last layer often learns faster. So a trainer reads a list of **rules** and gives each array its own settings.

A rule is `(kind, value, rate, decay, beta)`. It matches an array when:

- `kind` is `"dim"`: the array has exactly `value` axes (an `int`). A shape of `(5, 1)` has 2 axes.
- `kind` is `"start"`: the array's name starts with the text `value`.
- `kind` is `"end"`: the array's name ends with the text `value`.

The rules are tried from the top, and the **first** one that matches gives the array its group: the rule's index, from 0. An array that no rule matches is **frozen**: its group is `-1` and its weights never change.

Step $s$ has a factor $f_s$ shared by all groups. For an array with weights $w$, gradient $g$ and memory $m$ (zeros at the start), a step does, in this order:

$$m \leftarrow \text{beta} \cdot m + g$$

$$w \leftarrow w - \text{rate} \cdot f_s \cdot (m + \text{decay} \cdot w)$$

The $w$ on the right is the weight before this step. The decay never enters $m$.

**Write `train_in_groups(params, grads, rules, factors)`.** `params` is a list of `(name, array)`, `grads[s][i]` is the gradient of array `i` at step `s`, with the same shape, and `factors` is a 1-D array with one number a step. Return two lists in the order of `params`: the group numbers and the final arrays. Do not change the inputs.

The program around your function reads the cases and prints the results.
