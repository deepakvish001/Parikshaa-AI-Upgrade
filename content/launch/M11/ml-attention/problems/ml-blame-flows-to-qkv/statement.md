Given the gradient of the loss at the attention outputs, return the gradients for `Q`, `K` and `V`.

There are `n` listeners and `m` speakers. The outputs (notes) were made like this:

$$S = \frac{Q K^\top}{\sqrt{d}} \qquad A = \text{softmax}(S) \qquad Out = A V$$

Softmax runs along each row of $S$, and only over the speakers this listener is **allowed** to hear; all other weights are exactly 0. A listener with nobody allowed has only weights 0, and their note is a row of 0.

The loss $L$ is one number that depends on the notes. You do not see it, only its gradient at the notes, which says how fast $L$ grows when a number in them grows:

$$G_{ic} = \frac{\partial L}{\partial Out_{ic}}$$

**Write `share_blame(Q, K, V, allow, G)`.** The arrays are:

- `Q`: floats, shape `(n, d)`; `K`: floats, shape `(m, d)`; `V`: floats, shape `(m, p)`
- `allow`: booleans, shape `(n, m)`; `allow[i, j]` is true when listener `i` may hear speaker `j`
- `G`: floats, shape `(n, p)`

**Return three float arrays**, the gradients of $L$ for `Q`, `K` and `V`, each with the shape of its own array. Scores can be as large as 800. Do not change the inputs.

The program around your function reads the cases and prints the results.
