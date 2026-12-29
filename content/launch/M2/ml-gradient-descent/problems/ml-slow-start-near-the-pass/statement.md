Find how many gradient descent steps it takes to leave a box around a flat point.

Near the point $w = 0$ the function is

$$f(w) = \frac{1}{2} \sum_{i} h_i w_i^2$$

where each curvature $h_i$ can be above 0, below 0 or 0. From `w0`, repeat $w \leftarrow w - s \nabla f(w)$. The walk **is out** as soon as $|w_i| \ge R$ on at least one axis $i$.

**Write `leaves_the_pass(h, w0, s, R)`.** `h` and `w0` are 1-D float arrays of the same length; `s` and `R` are floats.

**Return two integers:**

- `steps`: the smallest number of steps after which the walk is out; `0` if `w0` is already out, `-1` if it never gets out;
- `axis`: the smallest index (from 0) with $|w_i| \ge R$ after exactly that many steps; `-1` if it never gets out.

The number of steps can exceed $10^{14}$, so walking them one by one is impossible. Work as in exact arithmetic: a tiny value never becomes 0. Do not change the inputs. The surrounding program reads the cases and prints the results.
