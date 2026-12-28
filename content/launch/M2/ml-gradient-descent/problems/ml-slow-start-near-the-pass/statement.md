At the top of a mountain pass the ground is level. It rises along some directions and falls along others. A ball put almost exactly there hardly moves for a long time, and a training run near such a point looks as if it had finished.

Close to the pass, at $w = 0$, the ground is

$$f(w) = \frac{1}{2} \sum_{i} h_i w_i^2$$

where a curvature $h_i$ can be above 0, below 0 or 0. Gradient descent with step size $s$ repeats $w \leftarrow w - s \nabla f(w)$ from the start `w0`.

The pass has a fence: the walk **is out** as soon as $|w_i| \ge R$ on at least one axis $i$.

**Write `leaves_the_pass(h, w0, s, R)`.** `h` and `w0` are 1-D float arrays of the same length, `s` and `R` are floats. Return two integers:

- `steps`: the smallest number of steps after which the walk is out. It is `0` if `w0` itself is out, and `-1` if the walk never gets out.
- `axis`: the index, counted from 0, of an axis with $|w_i| \ge R$ after exactly that many steps. If there are several, the smallest index. It is `-1` if the walk never gets out.

The number of steps can be above $10^{14}$, so walking them one by one is not possible. Work as in exact arithmetic: a tiny value never becomes 0 on the way. Do not change the inputs.

The program around your function reads the cases and prints the results.
