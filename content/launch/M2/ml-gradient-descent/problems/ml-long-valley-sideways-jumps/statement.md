Analyse gradient descent on a quadratic with a different curvature on each axis.

$$f(w) = \frac{1}{2} \sum_{i} a_i (w_i - b_i)^2$$

with curvature $a_i > 0$ and bottom $b_i$ on axis $i$. A step of size $s$ is $w \leftarrow w - s \nabla f(w)$.

**Write `valley_report(a, b, w0, c, s, k)`.** `a`, `b`, `w0`, `c` are 1-D float arrays of the same length, `s` a float, `k` an integer.

**Return four numbers:**

1. `jumps`: walk `k` steps of size `s` from `w0`. On one axis a step is a jump when $w_i - b_i$ is above 0 before it and below 0 after it, or the other way. Count all axes together, in exact arithmetic: nothing is rounded to 0 or overflows.
2. `best_step`: a step of size $s$ multiplies each $|w_i - b_i|$ by a factor. `best_step` makes the largest factor over all axes as small as possible.
3. `best_factor`: that smallest largest factor.
4. `scaled_factor`: measure axis $i$ in a new unit, $w_i = c_i u_i$, and descend on $u_i$ instead. Give the `best_factor` of this problem.

Do not change the inputs. The surrounding program reads the cases and prints the results.
