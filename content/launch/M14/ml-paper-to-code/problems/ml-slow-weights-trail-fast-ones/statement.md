Below is a method section written for this problem. **Build the optimiser from it, and the number that says how fast it converges.**

### Setup

The data has $n$ rows $x_i$ of $m$ features with targets $y_i$. Steps are counted from $t = 0$. Step $t$ uses a batch of $b$ rows: the rows with numbers $(t b + j) \bmod n$ for $j = 0, 1, \dots, b - 1$, so a batch can run over the end and go on from row 0. The loss of a set of $q$ rows is

$$\frac{1}{2q} \sum (x_i \cdot w - y_i)^2$$

### Method

There are two copies of the weights: fast ones $\theta$ and slow ones $\phi$. Both begin at $w_0$, and the momentum $v$ begins at 0.

**Fast step.** With $g$ the gradient of the batch loss at $\theta$:

$$v \leftarrow \beta v + g, \quad \theta \leftarrow \theta - \eta v$$

**Sync.** After every $k$ fast steps, first the slow weights move a share $a$ of the way, then the fast weights start again from them:

$$\phi \leftarrow \phi + a (\theta - \phi), \quad \theta \leftarrow \phi$$

**Momentum at a sync.** There are three versions:

- `keep`: $v$ stays as it is.
- `reset`: $v$ becomes 0.
- `blend`: $v \leftarrow a v + (1 - a) u$, where $u$ is the momentum as it was right after the previous sync (0 before the first one).

Training runs for $T$ fast steps. If $T$ is not a multiple of $k$, the last few fast steps have no sync after them.

### What is reported

**Training.** The loss of $\phi$ on all $n$ rows right after every sync, and $\phi$, $\theta$ and $v$ at the end.

**Rate.** Take the one-weight loss $f(w) = \frac{1}{2} h w^2$ with curvature $h$ and its exact gradient $h w$. Right after a sync the whole state is the pair $(\phi, v)$. One cycle, $k$ fast steps and the sync, turns this pair into the next one by a fixed $2 \times 2$ matrix. The rate is the largest absolute value of an eigenvalue of that matrix; for a complex eigenvalue it is the modulus. Below 1 the method converges.

**Write two functions:**

- `train(X, y, w0, lr, beta, k, a, mode, b, T)`: return the array of losses, $\phi$, $\theta$ and $v$. Here `lr` is $\eta$.
- `cycle_rate(h, lr, beta, k, a, mode)`: `h` is a 1-D array of curvatures. Return the rate for each.

Do not change the inputs. The program around your functions reads the cases and prints the results.
