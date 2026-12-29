Chhote runs ke losses par **power law** fit karo aur bade run ka loss predict karo:

$$\hat{y}(N) = a \cdot N^{-b}$$

Yahan $N$ model size hai, $a$ factor aur $b$ exponent. Positive $b$ matlab bade models ka loss kam.

Wahi `n` sizes `m` alag recipes se train hue. `losses` ki row `i` recipe `i` ki hai, aur column `j` `sizes[j]` ka. Kuch runs crash hue: unka loss `0` likha hai, aur unhe us recipe ke fit se **bahar** rakhna hai.

Har recipe ke liye, crash na hue runs par, wo $a$ aur $b$ dhoondo jo **logarithms** ke squared errors ka sum sabse kam karein:

$$\sum_{j} \left( \log y_j - \log \hat{y}(N_j) \right)^2$$

**`reach_the_big_run(sizes, losses, big)` likho.** `sizes` `n` length ka 1-D float array hai aur `losses` `(m, n)` shape ka float array. `m` length ke **teen 1-D arrays return karo:** exponents $b$, factors $a$, aur predicted losses $\hat{y}(big)$. Inputs ko mat badalna.

Logarithm ka base matter nahi karta: har base se wahi $a$ aur $b$ aate hain.
