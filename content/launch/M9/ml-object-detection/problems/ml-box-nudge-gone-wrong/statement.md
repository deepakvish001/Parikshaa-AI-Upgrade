**Find the bugs** in the functions that turn a true box into offsets from an **anchor** and back.

Boxes and anchors are `cx, cy, w, h`. For anchor $(a_x, a_y, a_w, a_h)$, box $(x, y, w, h)$ and weights $(k_x, k_y, k_w, k_h)$, `encode` must return (natural log)

$$t_x = k_x \cdot \frac{x - a_x}{a_w}, \quad t_y = k_y \cdot \frac{y - a_y}{a_h}, \quad t_w = k_w \cdot \log \frac{w}{a_w}, \quad t_h = k_h \cdot \log \frac{h}{a_h}$$

`decode` first divides each number by its weight, $d = t / k$, then must return

$$x = a_x + d_x \cdot a_w, \quad y = a_y + d_y \cdot a_h, \quad w = a_w \cdot \exp(\min(d_w, L)), \quad h = a_h \cdot \exp(\min(d_h, L))$$

$L$ is `limit`; there is no limit on the small side.

**What the team saw.**

- With square anchors and all weights 1, every test passes.
- With long flat anchors, encode then decode gives the same box, but numbers from another team's correct model put cars at the wrong height.
- With weights `10 10 5 5`, long buses come out much too short.

**Repair `encode(anchors, boxes, weights)` and `decode(anchors, deltas, weights, limit)`.** Boxes are `(n, 4)` float arrays, `weights` has 4 numbers, both return a new `(n, 4)` array. Do not change the inputs.
