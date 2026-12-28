A class discussion goes on all day. Every new speaker first listens to everyone who has spoken so far, so with 20,000 speakers a full table of weights would need 3.2 GB. This class weighs its speakers in a way that makes such a table unnecessary.

Speaker `i` has a query $q_i$ and a key $k_i$ of `d` numbers each, and a value $v_i$ of `m` numbers. The raw weights do not come from `exp`. They come from a **feature map** $\phi$, a function used on every number of a list alone, whose result is always above 0:

$$\phi(x) = 1 + x \ \text{ for } \ x \ge 0 \qquad \phi(x) = \frac{1}{1 - x} \ \text{ for } \ x < 0$$

The weight that listener $i$ gives to speaker $j$, and the output of listener $i$, are

$$w_{ij} = \phi(q_i) \cdot \phi(k_j) \qquad out_i = \frac{\sum_j w_{ij} \, v_j}{\sum_j w_{ij}}$$

where the dot is a dot product. The sums run over the speakers $j \le i$ (the listener too, nobody later) **of the same talk**. Several talks are packed one after another: `start[i] = 1` says that a new talk begins at place `i`, and nothing said before `i` is heard from then on. `start[0]` is always 1.

**Write `long_talk(Q, K, V, start)`.** `Q` and `K` are float arrays of shape `(n, d)`, `V` is a float array of shape `(n, m)`, and `start` is an integer array of shape `(n,)`. Return a float array of shape `(n, m)`. The function `phi` is ready in the starter. Do not change the inputs.

The program around your function reads the cases and prints the results.
