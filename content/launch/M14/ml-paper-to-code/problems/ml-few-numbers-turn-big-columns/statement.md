A big trained matrix is to be adapted with few new numbers. This section trains the **direction** of its columns with a low-rank update and their **length** with one number each. Build the forward pass, all gradients, and one training step.

### Setup

$W_0$ is a frozen matrix with $d$ rows and $k$ columns: it turns an input $x$ of $k$ numbers into an output of $d$ numbers. We train three things:

- $A$ with $r$ rows and $k$ columns, and $B$ with $d$ rows and $r$ columns,
- a magnitude vector $m$ with $k$ numbers, one for each **column** of $W_0$.

### Method

First the low-rank update is added, with the scale $\alpha / r$:

$$V = W_0 + \frac{\alpha}{r} \cdot B A$$

Let $n_j$ be the Euclidean length of **column** $j$ of $V$, over its $d$ rows. The adapted matrix takes the direction from $V$ and the length from $m$:

$$W_{ij} = m_j \cdot \frac{V_{ij}}{n_j}$$

For $N$ inputs $x$ with targets $y$, the outputs are $W x$ and the loss is

$$L = \frac{1}{2 N} \sum_{\text{inputs}} \| W x - y \|^2$$

so the squares are added over the $d$ outputs and averaged over the inputs only.

### Gradients

The gradients of $L$ with respect to $m$, $A$ and $B$ come in two modes:

- `full`: the true gradient. $n_j$ depends on $V$, so it depends on $A$ and $B$ too.
- `frozen`: the memory-saving form. While differentiating, every $n_j$ is treated as a **constant** with its present value. The forward pass and the loss do not change.

### What is reported

The loss $L$, the gradients, and the loss after **one** step of plain gradient descent: $m$, $A$ and $B$ each move by $-\eta$ times their gradient, all at once. The new loss uses the new $V$ and its **new** column lengths, in both modes.

**Write three functions**, each used by the next:

- `adapted(w0, a, b, m, alpha)` returns $V$, the lengths $n$ and the matrix $W$.
- `gradients(w0, a, b, m, alpha, x, y, mode)` returns the loss and the gradients of `m`, `a` and `b`, in this order.
- `dora_step(w0, a, b, m, alpha, x, y, mode, lr)` returns the loss, the three gradients and the loss after the step.

`x` holds one input in each row, `y` one target in each row. Do not change the inputs. The program around your functions reads the cases and prints the results.
