Batch ke liye ek dense ReLU layer nikaalo, aur bina batch wali akeli row ke liye bhi.

`X` `(n, d_in)`, `W` `(d_in, d_out)` (column `j` neuron `j` ka), `b` `(d_out,)`:

$$Z = X W + b, \qquad A = \max(0, Z)$$

$XW$ matrix product hai; maximum har number par alag. Yahi ReLU hai: positive numbers rakhta hai aur negative ko 0 banata hai.

**`dense_relu(X, W, b)` likho** jo `(n, d_out)` shape ka **`A` return kare**.

Ek row akeli aaye to `X` ka shape `(d_in,)`: `(d_out,)` shape return karo. Ek row wale batch ka shape `(1, d_in)` hai aur use `(1, d_out)` dena chahiye. Inputs mat badalna.
