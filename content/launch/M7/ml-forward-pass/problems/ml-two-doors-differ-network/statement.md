Harpreet's office has `k` doors. Each door has a sensor that gives `1` when it is open and `0` when it is shut. She has `m` pairs of doors, and for each pair she wants to know: **is one open while the other is shut?** The answer is `1` for yes and `0` for no.

The answers must come from a network with two layers of step neurons. A **step neuron** gives `1` when its sum $z$ is at least 0, and `0` when it is below 0. The network is fixed in the starter:

$$H = \text{step}(X W_1 + b_1), \qquad Y = \text{step}(H W_2 + b_2)$$

- `X` has shape `(n, k)`: one row for each moment, one column for each sensor.
- `H` holds the outputs of the `h` neurons in the first layer. It is called the hidden layer, because nobody outside sees it.
- `Y` has shape `(n, m)`: one column for each pair.

**Write `differ_network(k, pairs)`** that chooses the weights by hand and returns `W1, b1, W2, b2`. `pairs` is a list of `m` pairs `(p, q)` of sensor numbers, counted from 0. The shapes must be `(k, h)`, `(h,)`, `(h, m)` and `(m,)`, where you choose `h`, but it is at most `2 * m`. A pair may name the same sensor twice; a door never differs from itself, so its answer is always `0`.

Your network must be right for all sensor rows. Any weights that give the right answers are accepted. The program around your function runs the network on the rows and prints `Y`.
