Before you download or run a network, a small sum tells you how big it is. Every weight and every bias is one number that training can turn like a knob. These numbers are the network's **parameters**.

The network has `L` layers. `sizes` holds `L + 1` whole numbers $d_0, d_1, \ldots, d_L$: layer $k$ takes $d_{k-1}$ numbers and gives $d_k$. So its weights `W` have shape $(d_{k-1}, d_k)$, and its bias `b`, **if it has one**, has shape $(d_k,)$. For a batch `X` of shape $(n, d_{k-1})$, one row per example, the layer computes `X @ W + b`.

**Write `count_knobs(sizes, has_bias, bits, n)`.** `has_bias` is a list of `L` values, 1 if that layer has a bias and 0 if not. Return four things:

1. the list of the parameters of each layer;
2. the total number of parameters in the network;
3. the **bytes** needed to store them. Each parameter takes `bits` bits, and 8 bits are one byte. All parameters are stored one after the other with no gaps, and only the end is rounded **up** to a whole byte;
4. the **multiply-adds** for one batch of `n` rows. Each time a weight is multiplied by an input and added to a sum counts as one. Adding a bias is not counted.

All four must be exact whole numbers. The program around your function reads the cases and prints the results.
