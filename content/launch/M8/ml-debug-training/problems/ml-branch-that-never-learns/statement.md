**Find the bug** in a hand-written backward pass for a network that applies the same matrix several times.

`X` has shape `(n, d)`, `y` holds the `n` true values. Weights: $A$ `(d, k)`, $B$ `(k, k)`, $v$ `(k,)`. There are $R$ rounds (`rounds`), and **every round uses the same $B$**:

$$H_0 = \tanh(XA) \qquad H_{i+1} = H_i + \tanh(H_i B) \quad \text{for } i = 0, \dots, R - 1$$

The guesses are $\hat{y} = H_R v$, and the loss is

$$L = \frac{1}{n} \sum_{r=1}^{n} (\hat{y}_r - y_r)^2$$

`forward` is right and stays as it is. **`gradients(X, y, A, B, v, rounds)` should** return the loss $L$ and the exact slopes $\partial L / \partial A$, $\partial L / \partial B$, $\partial L / \partial v$, each shaped like its weight, without changing its inputs. The program then takes `steps` steps; in each, every weight goes down by `lr` times its slope.

**What people see.** The loss falls, but slowly. Nudging single weights shows:

- For $v$ the slopes are always right.
- For $B$ they are right with one round and wrong with more.
- For $A$ they are wrong even with one round. When $B$ starts as all zeros, $A$ does not move at all in the first step.

**Find what is wrong and repair `gradients`.**
