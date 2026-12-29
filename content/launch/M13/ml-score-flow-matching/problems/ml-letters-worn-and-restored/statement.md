For letters corrupted step by step (discrete diffusion), compute the model's one-step-back distribution and its KL loss.

**Write `step_back(kind, betas, t, clean, worn, scores)`.** `betas` `(T,)`, `betas[0]` is $\beta_1$. `t`, `clean`, `worn` are whole numbers `(n,)`: each letter has its **own** step `t` (1 to `T`). `scores` `(n, K)`.

Codes are `0` to `K - 1`. In step $s$ of $1, \dots, T$ each letter is hit with chance $\beta_s$, else it stays. A hit:

- `mix`: it becomes a code drawn evenly from all `K`, itself included.
- `blank`: it becomes the blank, code `K - 1`, for ever. A **clean** block of this kind has no blank.

$c_s$ is the code after step $s$, $c_0$ the clean letter. For worn $c_t$ and clean letter $i$:

$$q_i(j) = P(c_{t-1} = j \mid c_t, \, c_0 = i)$$

The network's scores $\ell_0, \dots, \ell_{K-1}$ are for the clean letter. Any $i$ that cannot be behind $c_t$ gets $\pi_i = 0$; softmax over the others gives $\pi_i$. Then

$$p(j) = \sum_i \pi_i \, q_i(j)$$

$$L = \sum_j q_{c_0}(j) \, \log \frac{q_{c_0}(j)}{p(j)}$$

Natural log; a term with $q_{c_0}(j) = 0$ counts as 0.

**Return `p` `(n, K)` and the losses `(n,)`.** A chance in `p` may print as 0 while the loss is an ordinary number, such as 900. Do not change the inputs.
