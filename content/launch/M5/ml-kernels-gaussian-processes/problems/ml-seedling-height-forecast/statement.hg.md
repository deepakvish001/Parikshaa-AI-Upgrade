Kernel ridge regression se naye paudhon ki height predict karo, aur strength $\lambda > 0$ leave-one-out se chuno.

Paudha `d` measures ki row $x_i$ hai aur height $y_i$. Likeness $k(a, b) = \exp(-\gamma \|a - b\|^2)$ hai. $\bar{y}$ saari `n` heights ka mean hai. Forecast hai

$$f(x) = \bar{y} + \sum_{i} \alpha_i \, k(x, x_i), \qquad (K + \lambda I) \, \alpha = y - \bar{y}$$

jahan $K_{ij} = k(x_i, x_j)$ aur $I$ identity matrix hai.

$\lambda$ chunne ke liye har row $i$ ko baari-baari baahar rakho: baaki `n - 1` rows se wahi system solve karo aur $x_i$ forecast karo. Mean $\bar{y}$ dobara **nahi** nikalta. Koi row na bache to forecast $\bar{y}$ hai. $f_{-i}(x_i)$ wo forecast ho to

$$E(\lambda) = \frac{1}{n} \sum_{i} (y_i - f_{-i}(x_i))^2$$

**`forecast_heights(X, y, gamma, lams, Q)` likho.** `X` ka shape `(n, d)`, `y` ka `(n,)`, `lams` mein strengths badhte kram mein, `Q` ka shape `(q, d)`. $E^*$ sabse chhota error hai. Wo **sabse bada** $\lambda$ chuno jiska $E(\lambda) \le E^* (1 + 10^{-9}) + 10^{-9}$ ho. **Wo $\lambda$, uska error, aur `q` forecasts return karo**, jo usse **saari** `n` rows se bane hon. Inputs mat badalna.

Sabse bade sizes par har row aur har strength ke liye naya system solve karna bahut slow hai.
