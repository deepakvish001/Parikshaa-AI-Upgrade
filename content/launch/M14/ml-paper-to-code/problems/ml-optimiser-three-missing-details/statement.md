You want to repeat an experiment from an **invented report**: we wrote it for this problem, and it is no real paper. Its method section leaves three details open, but it reports losses of one run. Find the only reading that gives those losses, then predict the losses the report did not print.

### Setup

The parameters are a vector $x$ with $d$ numbers. The loss is

$$f(x) = \frac{1}{2} \sum_{i=1}^{d} a_i \cdot (x_i - b_i)^2$$

so the gradient of number $i$ is $a_i \cdot (x_i - b_i)$. The run starts at the given $x_0$.

### Method

The invented report says only this:

"We keep running averages of the gradient and of its square, both zero at the start, with rates $\beta_1$ and $\beta_2$. Each step moves $x$ by the learning rate $\eta$ times the first average over the root of the second. A small $\epsilon$ keeps the division safe, and we use weight decay $\lambda$."

In symbols, step $k = 1, 2, \dots$ does this, number by number, where $g$ is the gradient at the old $x$:

$$m \leftarrow \beta_1 \cdot m + (1 - \beta_1) \cdot g \qquad v \leftarrow \beta_2 \cdot v + (1 - \beta_2) \cdot g^2$$

The report does not say which side of each pair was used:

1. **Correction.** `corrected`: the step uses $\hat{m} = m / (1 - \beta_1^k)$ and $\hat{v} = v / (1 - \beta_2^k)$. `raw`: it uses $\hat{m} = m$ and $\hat{v} = v$. The stored $m$ and $v$ are never changed by this.
2. **Epsilon.** `outside`: the divisor is $\sqrt{\hat{v}} + \epsilon$. `inside`: it is $\sqrt{\hat{v} + \epsilon}$.
3. **Decay.** `coupled`: $\lambda \cdot x$ is added to $g$ before both averages, and the step is $x \leftarrow x - \eta \cdot \hat{m} / \text{divisor}$. `decoupled`: $g$ stays as it is, and the step is $x \leftarrow x - \eta \cdot \hat{m} / \text{divisor} - \eta \cdot \lambda \cdot x$, with the old $x$ everywhere on the right.

### What is reported

For some step numbers, the report gives $f(x)$ **after** that step, rounded to 8 decimals. This is the plain $f$, with no decay term in it.

Number the eight readings from 0 to 7: `4` for `raw`, plus `2` for `inside`, plus `1` for `decoupled`. The **gap** of a reading is the largest absolute difference between its losses and the reported ones. The true reading has a gap under `0.0000001`; every other gap is at least `0.001`.

**Write three functions**, each used by the next:

- `run(code, steps, lr, b1, b2, eps, wd, a, b, x0)` returns the losses after steps 1 to `steps` and the final `x`.
- `gaps(at, losses, ...)` returns the eight gaps, in the order 0 to 7.
- `reproduce_run(...)` returns the gaps, the number of the true reading, its losses at the asked steps, and its `x` after the last asked step.

Do not change the inputs. The program around your functions reads the cases and prints the results.
