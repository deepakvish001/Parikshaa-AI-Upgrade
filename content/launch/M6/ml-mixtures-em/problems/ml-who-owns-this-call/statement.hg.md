Diagonal Gaussian mixture mein har call ka `k` bird kinds mein hissa aur recording ka log-likelihood nikaalo.

Har call `d` numbers hai. Kind $j$ calls ka $w_j$ hissa karti hai, aur uska measurement $c$ normal hai, mean $\mu_{jc}$ aur variance $v_{jc}$, har ek independent. Kind $j$ mein call $x_i$ ki weighted density hai

$$p_{ij} = w_j \cdot \prod_{c=1}^{d} \frac{1}{\sqrt{2 \pi v_{jc}}} \exp\left(-\frac{(x_{ic} - \mu_{jc})^2}{2 v_{jc}}\right)$$

**Hissa** $r_{ij} = p_{ij} / \sum_{m} p_{im}$ hai. Score $\sum_i \log \sum_j p_{ij}$ (natural log).

**`share_calls(x, weights, means, variances)` likho.** Shapes `(n, d)`, `(k,)`, `(k, d)`, `(k, d)`. **Hisse**, shape `(n, k)`, **aur score return karo**.

Call har chidiya se itni door ho sakti hai ki har $p_{ij}$ float ke liye bahut chhota ho; results tab bhi sahi hon. Weight 0 ho sakta hai: us kind ka hissa 0.
