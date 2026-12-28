Harpreet's sweet shop in Patiala checks every box with a network that runs on an old tablet. The tablet can hold at most `budget` parameters. A **parameter** is one stored number: a weight or a bias.

The network has `d` inputs, then `depth` hidden layers which all have the same number of units `h`, then an output layer of `c` units. Each layer is joined to the one before it, so a layer with `p` inputs and `q` units has $p \cdot q$ weights. If `bias` is 1, every layer, also the output layer, has one more number for each of its units. If `bias` is 0, no layer has a bias.

**Write `widest_hidden(d, c, depth, bias, budget)`.** Return two whole numbers: the largest `h` for which all parameters of the network fit into the budget, and how many places of the budget are then left over. If even `h = 1` does not fit, no network is stored: return `0` and the whole `budget`.

All answers are exact whole numbers, and the budget can be as large as $10^{18}$.

The program around your function reads the cases and prints the results.
