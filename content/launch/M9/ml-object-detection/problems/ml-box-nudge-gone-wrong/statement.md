A car detector does not predict a box directly. It takes a ready-made box, the **anchor**, and predicts four small numbers that move and stretch it. `encode` makes these numbers from a true box, for training. `decode` turns predicted numbers back into a box.

Every box and anchor is written `cx, cy, w, h`: the middle, the width and the height. For an anchor $(a_x, a_y, a_w, a_h)$, a box $(x, y, w, h)$ and four weights $(k_x, k_y, k_w, k_h)$, `encode` must return

$$t_x = k_x \cdot \frac{x - a_x}{a_w}, \quad t_y = k_y \cdot \frac{y - a_y}{a_h}, \quad t_w = k_w \cdot \log \frac{w}{a_w}, \quad t_h = k_h \cdot \log \frac{h}{a_h}$$

with the natural logarithm. `decode` first divides each number by its weight, $d = t / k$, and then must return

$$x = a_x + d_x \cdot a_w, \quad y = a_y + d_y \cdot a_h, \quad w = a_w \cdot \exp(\min(d_w, L)), \quad h = a_h \cdot \exp(\min(d_h, L))$$

Here $L$ is `limit`. It stops a wild prediction from making an endless box. There is no limit on the small side.

**The starter holds the team's two functions, and they are wrong.** What the team saw:

- With square anchors and all four weights at 1, every test passes.
- With long flat anchors, encoding a box and decoding the result still gives the same box back. But numbers predicted by another team's correct model put the cars at the wrong height.
- With the weights `10 10 5 5`, long buses come out much too short.

**Repair `encode(anchors, boxes, weights)` and `decode(anchors, deltas, weights, limit)`.** All boxes are `(n, 4)` float arrays, `weights` has 4 numbers, and both functions return a new `(n, 4)` array. Do not change the inputs.

The program around your functions reads the cases, calls both and prints the results.
