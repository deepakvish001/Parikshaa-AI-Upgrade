In some deep networks a signal is never replaced. It flows on as one stream, and each of the `N` blocks only **adds** something to it:

$$x_i = x_{i-1} + a \cdot f_i(x_{i-1}), \quad i = 1, \dots, N$$

The number $a \ge 0$ is the same for all blocks. It decides how loud the additions are at the start of training. We know this about them:

- the stream begins with mean 0 and variance `v0`;
- $f_i(x_{i-1})$ has mean 0 and does not correlate with $x_{i-1}$;
- the variance of $f_i(x_{i-1})$ is $g_i$ times the variance of $x_{i-1}$, the stream that enters block $i$. The number $g_i$ is the **gain** of the block.

A common rule takes $a = 1 / \sqrt{N}$ and does not look at the gains. We want to know how good the rule is. So write the multiplier as

$$a = \frac{c}{\sqrt{N}}$$

and look for $c$: when $c = 1$, the rule is right.

**Write `tune_branches(v0, gains, targets)`.** `gains` is a 1-D float array with `N` values and `targets` a 1-D float array. Return two things:

- an array with one $c \ge 0$ for each target: with this $c$, the variance of the stream after all `N` blocks is exactly the target. If the target equals `v0`, the answer is `0`. If no $c$ reaches the target, the answer is `-1`;
- the logarithm to base 10 of the final variance under the common rule, $c = 1$.

Do not change the inputs. The variance under the rule itself can be too large for a float; its logarithm never is.
