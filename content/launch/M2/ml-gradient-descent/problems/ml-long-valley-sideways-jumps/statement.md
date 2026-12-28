A valley that is steep across and almost flat along its length is hard for gradient descent: the walker keeps jumping from one side to the other and hardly moves forward. The simplest such valley has its own curvature on every axis:

$$f(w) = \frac{1}{2} \sum_{i} a_i (w_i - b_i)^2$$

Here $a_i > 0$ is the curvature of axis $i$ and $b_i$ is where the bottom lies on that axis. One step with step size $s$ is $w \leftarrow w - s \nabla f(w)$.

**Write `valley_report(a, b, w0, c, s, k)`.** `a`, `b`, `w0` and `c` are 1-D float arrays of the same length, `s` is a float and `k` is an integer. Return four numbers:

1. `jumps`: walk `k` steps of size `s` from `w0`. On one axis, a step is a jump when $w_i - b_i$ is above 0 before it and below 0 after it, or the other way round. Count the jumps of all axes together. Work in exact arithmetic: nothing is rounded to 0 or overflows on the way.
2. `best_step`: with step size $s$, one step multiplies the distance $|w_i - b_i|$ by some factor. Take the largest factor over all axes. `best_step` is the step size that makes this largest factor as small as possible.
3. `best_factor`: that smallest possible largest factor.
4. `scaled_factor`: now measure axis $i$ in a new unit, $w_i = c_i u_i$, and run gradient descent on the numbers $u_i$ instead of $w_i$. Give the `best_factor` of this new problem.

Do not change the inputs. The program around your function reads the cases and prints the results.
