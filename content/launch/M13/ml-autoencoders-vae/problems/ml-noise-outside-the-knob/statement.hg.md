Reparameterisation trick se VAE codes draw karo, aur gradients mean aur log variance tak wapas bhejo.

**`draw_and_send_back(mu, logvar, eps, A, X)` likho.** Shapes: `(n, k)`, `(n, k)`, `(S, n, k)`, `(k, d)`, `(n, d)`. Code ke `k` numbers mein se har ek ka ek mean $\mu$ aur variance ka natural log $\ell = \log \sigma^2$ hai. `eps` mein pehle se phenka hua noise hai (mean 0 aur variance 1, har code number ka ek draw). Photo `i` ke code ka draw `s` hai

$$z_{sij} = \mu_{ij} + \sigma_{ij} \cdot \epsilon_{sij}$$

$\sigma$ standard deviation (**spread**) hai, variance ka square root.

Photo `i` ka loss `S` draws ka **mean** hai, is cheez ka:

$$L(z) = \frac{1}{2} \sum_{p=1}^{d} \left( \sum_{j=1}^{k} z_j A_{jp} - x_p \right)^2$$

jahan `x`, `X` ki row `i` hai aur `A` mein fixed decoder weights hain. Starter ka `loss_slope(z, A, X)`, `(n, k)` ya `(S, n, k)` shape ke codes ke liye usi shape mein $\partial L / \partial z$ deta hai.

**Teen arrays return karo:**

- saare codes `z`, `(S, n, k)`;
- har photo ke loss ka uske apne $\mu$ se gradient, `(n, k)`;
- uske apne $\ell$ se gradient, `(n, k)`.

$\mu$ ya $\ell$ hilne par noise wahi rehta hai. Photos par average mat lo.
