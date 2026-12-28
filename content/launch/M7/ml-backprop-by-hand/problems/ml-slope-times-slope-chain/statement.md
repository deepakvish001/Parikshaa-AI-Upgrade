Kaveri's sweet shop turns one sugar reading `x` into a quality mark by a chain of small steps. Each step takes one number and gives one number. The number after step $i$ is $v_i$, with $v_0 = x$ and the final mark $y = v_k$.

A step has a name and a number `c` (it is 0 where the step does not use it). Here $v$ is the number that enters the step:

- `add`: $v + c$
- `times`: $c \cdot v$
- `square`: $v^2$
- `relu`: $\max(0, v)$, and its slope at exactly 0 is 0
- `sigmoid`: $\frac{1}{1 + e^{-v}}$
- `exp`: $e^v$

The **slope of the mark at stage $i$** says how many times bigger the move of $y$ is than a tiny move of $v_i$, when only the steps after stage $i$ react:

$$g_i = \frac{\partial y}{\partial v_i}$$

**Write `chain_slopes(x, steps)`.** `steps` is a list of pairs `(name, c)`. Return two things: the mark $y$, and the list $g_0, g_1, \ldots, g_k$ with `k + 1` slopes, from the input to the mark itself.

The program around your function reads the cases and prints the results.
