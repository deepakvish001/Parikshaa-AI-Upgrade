A forger makes copies of old block prints and an inspector scores each print. A score $s$ can be any real number, and the inspector's belief that the print is real is

$$\sigma(s) = \frac{1}{1 + e^{-s}}$$

One batch has $n$ real prints with scores $r_1, \dots, r_n$ and $m$ fakes with scores $f_1, \dots, f_m$. The inspector wants this loss to be small:

$$L_D = -\frac{1}{n}\sum_{i=1}^{n} \log \sigma(r_i) - \frac{1}{m}\sum_{j=1}^{m} \log(1 - \sigma(f_j))$$

The forger can make either of two losses small:

$$L_A = \frac{1}{m}\sum_{j=1}^{m} \log(1 - \sigma(f_j))$$

$$L_B = -\frac{1}{m}\sum_{j=1}^{m} \log \sigma(f_j)$$

**Write `forger_losses(real, fake)`.** `real` has shape `(n,)` and `fake` has shape `(m,)`, both float arrays of scores. Return five things in this order: $L_D$, $L_A$, $L_B$, the array of slopes $\partial L_A / \partial f_j$ and the array of slopes $\partial L_B / \partial f_j$, both of shape `(m,)`.

`log` is the natural logarithm. Scores go as far as `1000` and `-1000`, and every answer must still be a correct finite number. Do not change the inputs.

The program around your function reads the cases and prints the results.
