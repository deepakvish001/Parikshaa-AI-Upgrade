Choose weights by hand so that a two-layer network of step neurons answers, for each pair of doors, **is one open and the other shut?** (`1` yes, `0` no).

A door sensor gives `1` when open, `0` when shut. A **step neuron** gives `1` when its sum $z$ is at least 0, else `0`.

$$H = \text{step}(X W_1 + b_1), \qquad Y = \text{step}(H W_2 + b_2)$$

`X` is `(n, k)`, one column per sensor; `H` holds the `h` hidden neurons; `Y` is `(n, m)`, one column per pair.

**Write `differ_network(k, pairs)`** returning `W1, b1, W2, b2`. `pairs` lists `m` pairs `(p, q)` of sensor numbers from 0. Shapes must be `(k, h)`, `(h,)`, `(h, m)` and `(m,)`, with `h` your choice but at most `2 * m`. A pair may name the same sensor twice; then the answer is always `0`.

The network must be right for all sensor rows. Any weights that give right answers are accepted.
