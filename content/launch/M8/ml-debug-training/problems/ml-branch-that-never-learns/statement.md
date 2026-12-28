A dairy guesses how much milk the villages will bring tomorrow. Its small network was written by hand, with its own backward pass, and you review it.

`X` has shape `(n, d)`, one row per day, and `y` holds the `n` true amounts. The weights are $A$ of shape `(d, k)`, $B$ of shape `(k, k)` and $v$ of shape `(k,)`. The hidden numbers start as $H_0$ and are then changed in $R$ rounds (`rounds` in the program). **Every round uses the same matrix $B$**:

$$H_0 = \tanh(XA) \qquad H_{i+1} = H_i + \tanh(H_i B) \quad \text{for } i = 0, \dots, R - 1$$

The guesses are $\hat{y} = H_R v$, and the loss is the mean squared error:

$$L = \frac{1}{n} \sum_{r=1}^{n} (\hat{y}_r - y_r)^2$$

`forward` is right and stays as it is. **`gradients(X, y, A, B, v, rounds)` should** return four things: the loss $L$, and the exact slopes $\partial L / \partial A$, $\partial L / \partial B$ and $\partial L / \partial v$, each with the shape of its weight. It does not change its inputs. The program around it then takes `steps` steps; in each one, every weight goes down by `lr` times its slope.

**What people see.** The loss falls, but slowly. Someone nudged single weights a little and watched $L$, to check the slopes:

- For $v$ the slopes are always right.
- For $B$ they are right with one round and wrong with more rounds.
- For $A$ they are wrong even with one round. When $B$ starts as all zeros, $A$ does not move at all in the first step.

The program runs. **Find what is wrong and repair `gradients`.**
