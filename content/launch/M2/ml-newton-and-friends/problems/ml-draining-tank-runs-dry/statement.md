A water tank drains through a hole at its bottom. Physics says that the **square root** of the water's height falls at a steady rate until the tank is empty, and then it stays 0. Our gauge also has a fixed error. So at time $t$ the gauge should show

$$m(t) = c + \left( \max(0,\ r - k t) \right)^2$$

Here $r$ is the root of the height at the start, $k$ is how fast the root falls, and $c$ is the error of the gauge. We have `n` readings $h_i$ at the times $t_i$ and want the three numbers with a small sum of squared misses:

$$S(r, k, c) = \sum_{i=1}^{n} \left( h_i - m(t_i) \right)^2$$

$m$ is not a straight-line function of $r$ and $k$, so one solve is not enough. Begin with a guess and repeat this step exactly `steps` times:

- At the present $(r, k, c)$ replace every $m(t_i)$ by its straight-line copy: its value there, plus its slope for $r$ times the change of $r$, plus the same for $k$ and for $c$.
- Find the three changes that make the sum of squared misses **of these copies** as small as possible.
- Add all three changes in full, at the same time.

At a time when the present tank is empty, $m$ does not change with $r$ or $k$: both slopes are 0 there.

**Write `fit_tank(t, h, start, steps)`.** `t` and `h` have shape `(n,)` and the times come in any order; `start` has shape `(3,)` and holds $r$, $k$, $c$. Return three things: the final numbers as an array of shape `(3,)`, an array of `steps + 1` values of $S$ (at the start and after each step), and the time at which the final tank runs dry, $r / k$. Do not change the inputs.

In every test each step has exactly one best change, and the final $r$ and $k$ are above 0. The program around your function reads the cases and prints the results.
