Kuch networks photo ko ek tay code mein nahi badalte. Code ke `k` numbers mein har ek ke liye wo ek **mean** $\mu$ aur **variance** ka natural logarithm, $\ell = \log \sigma^2$, dete hain. Phir code usi mean aur variance wale bell curve se random nikala jaata hai. Aisa network train karne ke liye pata hona chahiye ki $\mu$ ya $\ell$ zara sa hile to loss kitna badalta hai, jabki beech mein paasa hai.

Yahan paasa pehle hi phenka ja chuka hai. `eps` mein mean 0 aur variance 1 wale bell curve ke draws hain, aur photo `i` ke code ka draw `s` ye hai

$$z_{sij} = \mu_{ij} + \sigma_{ij} \cdot \epsilon_{sij}$$

jahan $\sigma$ standard deviation hai, variance ka square root. Picture aur examples mein ise **spread** kaha gaya hai.

Photo `i` ka loss **`S` draws par mean** hai is cheez ka

$$L(z) = \frac{1}{2} \sum_{p=1}^{d} \left( \sum_{j=1}^{k} z_j A_{jp} - x_p \right)^2$$

Yahan `x`, `X` ki row `i` hai, aur `A` mein decoder ke tay weights hain. Starter mein `loss_slope(z, A, X)` hai, jo `(n, k)` ya `(S, n, k)` shape ke codes ke liye $\partial L / \partial z$ usi shape mein deta hai.

**`draw_and_send_back(mu, logvar, eps, A, X)` likho.** Shapes `(n, k)`, `(n, k)`, `(S, n, k)`, `(k, d)` aur `(n, d)` hain. Teen arrays return karo:

- saare codes `z`, shape `(S, n, k)`;
- har photo ke loss ka gradient uske apne $\mu$ ke hisaab se, shape `(n, k)`;
- har photo ke loss ka gradient uske apne $\ell$ ke hisaab se, shape `(n, k)`.

$\mu$ ya $\ell$ hilne par noise waisa hi rehta hai. Photos par average mat lo.
