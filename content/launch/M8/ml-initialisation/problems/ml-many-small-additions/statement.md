Find how strongly residual blocks must add to a stream so that its final variance equals a target.

Each of `N` blocks only **adds** to the stream:

$$x_i = x_{i-1} + a \cdot f_i(x_{i-1}), \quad i = 1, \dots, N$$

with the same $a \ge 0$ for all blocks. Known facts:

- the stream starts with mean 0 and variance `v0`;
- $f_i(x_{i-1})$ has mean 0 and does not correlate with $x_{i-1}$;
- the variance of $f_i(x_{i-1})$ is $g_i$ times the variance of $x_{i-1}$. $g_i$ is the block's **gain**.

A common rule takes $a = 1 / \sqrt{N}$ and ignores the gains. To judge it, write

$$a = \frac{c}{\sqrt{N}}$$

so that $c = 1$ is the rule.

**Write `tune_branches(v0, gains, targets)`.** `gains` is a 1-D float array of `N` values, `targets` a 1-D float array. Return two things:

- an array with one $c \ge 0$ per target: with it, the variance after all `N` blocks is exactly the target. If the target equals `v0`, the answer is `0`. If no $c$ reaches it, the answer is `-1`;
- the base 10 logarithm of the final variance under the rule, $c = 1$.

Do not change the inputs. That variance itself can be too large for a float; its logarithm never is.
