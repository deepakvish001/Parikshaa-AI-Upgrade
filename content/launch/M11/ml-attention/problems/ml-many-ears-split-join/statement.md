In a class discussion one ear can follow who spoke last, another who asked the question. A layer with several **heads** works like that: each head is a small attention of its own, on its own share of the numbers, and at the end all heads write into one notebook.

`X` has shape `(b, n, d)`: `b` discussions, `n` words each, `d` numbers a word. `heads` divides `d`, and each head gets $s = d / \text{heads}$ numbers. For one discussion:

$$Q = X W_Q \qquad K = X W_K \qquad V = X W_V$$

Head $a$ (counted from 0) owns the `s` **neighbouring** columns $a \cdot s$ to $a \cdot s + s - 1$ of $Q$, $K$ and $V$; call them $Q^{(a)}$, $K^{(a)}$, $V^{(a)}$. Its weights and its result are

$$A^{(a)} = \text{softmax}\left(\frac{Q^{(a)} K^{(a)\top}}{\sqrt{s}}\right) \qquad H^{(a)} = A^{(a)} V^{(a)}$$

Softmax runs along each row, so every listener's weights add up to 1. Then the results are laid side by side, head 0 first, into a table $H$ with `d` columns, and the output is $H W_O$. All four matrices have shape `(d, d)`. There is no mask.

**Write `many_ears(X, WQ, WK, WV, WO, heads)`.** Return two float arrays: the output of shape `(b, n, d)`, and the weights with the **head axis first**, shape `(heads, b, n, n)`: place `[a, c, i, j]` is how much listener `i` hears word `j` in head `a` of discussion `c`. Do not change the inputs.

The program around your function reads the cases and prints the results.
