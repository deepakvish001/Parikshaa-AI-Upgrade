Find the largest hidden width `h` whose network still fits in `budget` parameters (weights and biases).

The network has `d` inputs, `depth` hidden layers of `h` units each, and an output layer of `c` units. A layer with `p` inputs and `q` units has $p \cdot q$ weights. If `bias` is 1, every layer, the output too, has one more number per unit; if 0, none has.

**Write `widest_hidden(d, c, depth, bias, budget)`.** **Return two whole numbers:** the largest fitting `h`, and the places of the budget left over. If even `h = 1` does not fit, return `0` and the whole `budget`.

All answers are exact whole numbers, and the budget can be as large as $10^{18}$.
