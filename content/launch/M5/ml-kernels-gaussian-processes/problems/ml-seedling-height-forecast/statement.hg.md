Ek nursery `n` paudhon ko jaanti hai: `d` naapon ki row $x_i$ (light, paani, ...) aur ek mahine baad ki height $y_i$. Use `q` naye paudhon ki height chahiye. Likeness $k(a, b) = \exp(-\gamma \|a - b\|^2)$ hai, jahan $\|a - b\|^2$ differences ke squares ka sum hai.

$\bar{y}$ saari `n` heights ka mean hai. Strength $\lambda > 0$ ke liye forecast ye hai:

$$f(x) = \bar{y} + \sum_{i} \alpha_i \, k(x, x_i), \qquad (K + \lambda I) \, \alpha = y - \bar{y}$$

Yahan $K_{ij} = k(x_i, x_j)$ hai aur $I$ identity matrix hai.

$\lambda$ chunne ke liye har row ek baar test hoti hai. Row $i$ ko bahar rakho: baaki `n - 1` rows se wahi system $\alpha$ ke liye solve karo, aur $x_i$ ka forecast karo. Mean $\bar{y}$ dobara **nahi** nikaala jaata; wo saari `n` heights ka mean hi rehta hai. Koi row na bache to forecast $\bar{y}$ hai. Is forecast ko $f_{-i}(x_i)$ kahein to $\lambda$ ka error ye hai:

$$E(\lambda) = \frac{1}{n} \sum_{i} (y_i - f_{-i}(x_i))^2$$

**`forecast_heights(X, y, gamma, lams, Q)` likho.** `X` ka shape `(n, d)` hai, `y` ka `(n,)`, `lams` mein strengths badhte kram mein hain, `Q` ka shape `(q, d)` hai. $E^*$ sabse chhota error hai. Wo **sabse bada** $\lambda$ chuno jiske liye $E(\lambda) \le E^* (1 + 10^{-9}) + 10^{-9}$ ho. Wo $\lambda$, uska error, aur **saari** `n` rows se usi ke `q` forecasts return karo. Inputs ko mat badalna.

Har row aur har strength ke liye naya system solve karna sabse bade sizes par bahut dheema hai.
