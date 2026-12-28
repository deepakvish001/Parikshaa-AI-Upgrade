A letter passes through `L` desks. In office A every desk throws the letter away and sends on only its own note. In office B every desk puts its note **into the envelope with the letter it received**, and sends on both. Deep networks are built like office B. Adding the input back is called a **residual connection**.

Desk $l$ is a small layer with a square matrix $W_l$. For a table $x$ with one word per row its note is

$$f_l(x) = \tanh(x\, W_l)$$

taken number by number. Both offices start from the same table $a_0 = b_0 = x$:

$$a_l = f_l(a_{l-1}) \qquad\qquad b_l = b_{l-1} + f_l(b_{l-1})$$

The **norm** of a table is $\|a\| = \sqrt{\sum a_{ij}^2}$, over **all** its numbers together. It tells how much signal is left.

**Write `two_stacks(x, W)`.** `x` is a float64 array of shape `(T, d)`: `T` words, `d` numbers each. `W` is a float64 array of shape `(L, d, d)`; `W[0]` belongs to the first desk. Return three arrays: the last table $a_L$ of shape `(T, d)`, the last table $b_L$ of shape `(T, d)`, and the norms, of shape `(2, L)`: row 0 holds $\|a_1\|, \dots, \|a_L\|$ and row 1 holds $\|b_1\|, \dots, \|b_L\|$. Do not change the inputs.

The program around your function reads the cases and prints the results.
