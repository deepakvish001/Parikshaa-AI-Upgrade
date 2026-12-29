Implement DoRA: a low-rank update sets each column's **direction**, one trained number sets its **length**.

**Write three functions**, each using the previous:

- `adapted(w0, a, b, m, alpha)` returns $V$, lengths $n$ and $W$.
- `gradients(w0, a, b, m, alpha, x, y, mode)` returns the loss and gradients of `m`, `a`, `b`, in this order.
- `dora_step(w0, a, b, m, alpha, x, y, mode, lr)` returns the loss, the three gradients and the loss after one step.

$W_0$ `(d, k)` is frozen. Trained: $A$ `(r, k)`, $B$ `(d, r)`, $m$ with `k` numbers. With scale $\alpha / r$:

$$V = W_0 + \frac{\alpha}{r} \cdot B A$$

$n_j$ is the Euclidean length of **column** $j$ of $V$:

$$W_{ij} = m_j \cdot \frac{V_{ij}}{n_j}$$

`x`, `y` hold one input and target per row, $N$ rows:

$$L = \frac{1}{2 N} \sum_{\text{inputs}} \| W x - y \|^2$$

(summed over outputs, averaged over inputs).

- `mode` `full`: true gradient; $n_j$ depends on $A$, $B$ too.
- `mode` `frozen`: every $n_j$ is a **constant** while differentiating; forward and loss unchanged.

**The step:** $m$, $A$, $B$ each move by $-\eta$ times their gradient, all at once. The new loss uses the new $V$ and **new** column lengths, in both modes. Do not change the inputs.
