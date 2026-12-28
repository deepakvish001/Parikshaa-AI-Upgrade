In a letter sorting office every letter goes over the same desk. A transformer (the model behind chat programs) has such a desk too, the **feed-forward layer**: a small calculation done on each word alone, with the same weights for every word of every text.

A word is a list $x$ of `d` numbers. The desk does three things:

$$m = \max(0,\ x W_1 + b_1) \qquad y = m W_2 + b_2$$

1. **Widen:** $x W_1 + b_1$ is a list of `h` numbers, usually more than `d`.
2. **Bend:** every number below 0 becomes 0. The result is the middle list $m$.
3. **Narrow:** $m W_2 + b_2$ is a list of `d` numbers again. It is not bent.

One of the `h` middle places is **asleep** when its number in $m$ is 0 for **every word of every text** in the batch.

**Write `desk_work(x, W1, b1, W2, b2)`.** All arguments are float64 arrays: `x` has shape `(B, T, d)`, that is `B` texts of `T` words; `W1` has shape `(d, h)`, `b1` shape `(h,)`, `W2` shape `(h, d)` and `b2` shape `(d,)`. A word is a row, so it stands on the left of the matrix. Return the array of all $y$ with shape `(B, T, d)`, and the number of places that are asleep. Do not change the inputs.

The program around your function reads the cases and prints the results.
