A print block carries letters with codes `0` to `K - 1`. It wears out in steps $1, \dots, T$. In step $s$ each letter, on its own, is hit with chance $\beta_s$; otherwise it stays. What a hit does depends on `kind`:

- `mix`: the letter becomes a code drawn evenly from all `K` codes, itself included.
- `blank`: the letter becomes the blank, code `K - 1`, for ever. A **clean** block of this kind holds no blank.

After step $s$ a letter has the code $c_s$; $c_0$ is the clean letter. From the worn letter $c_t$ we want the code one step earlier. If the clean letter is $i$, its exact chances are

$$q_i(j) = P(c_{t-1} = j \mid c_t, \, c_0 = i)$$

A network gives only scores $\ell_0, \dots, \ell_{K-1}$ for the clean letter. Any $i$ that cannot be the clean letter behind $c_t$ gets $\pi_i = 0$. The softmax over the scores of the other codes gives their chances $\pi_i$. The model's step back, and its loss against the true $c_0$, are

$$p(j) = \sum_i \pi_i \, q_i(j)$$

$$L = \sum_j q_{c_0}(j) \, \log \frac{q_{c_0}(j)}{p(j)}$$

The logarithm is natural; a term with $q_{c_0}(j) = 0$ counts as 0.

**Write `step_back(kind, betas, t, clean, worn, scores)`.** `betas` has shape `(T,)`, and `betas[0]` is $\beta_1$. The whole numbers `t`, `clean` and `worn` have shape `(n,)`: each letter has its **own** step `t`, from 1 to `T`. `scores` has shape `(n, K)`. Return `p`, shape `(n, K)`, and the losses, shape `(n,)`.

A chance in `p` may print as 0 while the loss is an ordinary number, such as 900. Do not change the inputs.
