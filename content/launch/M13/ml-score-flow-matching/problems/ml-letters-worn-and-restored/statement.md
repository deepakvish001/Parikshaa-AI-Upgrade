A wooden print block carries letters with codes `0` to `K - 1`. The block wears out in steps $1, \dots, T$. In step $s$ each letter, on its own and with chance $\beta_s$, is hit; otherwise it stays as it is. What a hit does depends on the block's `kind`:

- `mix`: the letter is replaced by a code drawn evenly from all `K` codes, itself included.
- `blank`: the letter becomes the code `K - 1`, the blank. A blank stays blank for ever. In this kind a **clean** block never holds a blank.

Write $c_s$ for the code of one letter after step $s$, so $c_0$ is the clean letter. We see the worn letter $c_t$ and want to go back one step. If the clean letter were known to be $i$, the best answer would be the exact chance

$$q_i(j) = P(c_{t-1} = j \mid c_t, \, c_0 = i)$$

But a network gives only scores $\ell_0, \dots, \ell_{K-1}$ for the clean letter. First strike out every $i$ that cannot be the clean letter of this worn letter: such an $i$ gets the chance $\pi_i = 0$. The softmax over the scores of the codes that are left gives the other $\pi_i$. The model's step back is then

$$p(j) = \sum_i \pi_i \, q_i(j)$$

In training the true clean letter $c_0$ is known, and the loss of the letter is

$$L = \sum_j q_{c_0}(j) \, \log \frac{q_{c_0}(j)}{p(j)}$$

with the natural logarithm; a term with $q_{c_0}(j) = 0$ counts as 0.

**Write `step_back(kind, betas, t, clean, worn, scores)`.** `betas` has shape `(T,)` and `betas[0]` is $\beta_1$. The rest is a batch of `n` letters: `t`, `clean` and `worn` are whole-number arrays of shape `(n,)`, each letter with its **own** step $1 \le t \le T$, and `scores` has shape `(n, K)`. Return `p` of shape `(n, K)` and the losses of shape `(n,)`.

The scores can be hundreds apart, so `p` may hold a 0 while the loss is still an ordinary number, for example 900. The answer must be right there too. Do not change the inputs.
