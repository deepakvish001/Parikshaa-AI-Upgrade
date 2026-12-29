`n` model sizes ke losses par **floor** $c$ wala scaling law fit karo. Text kuch had tak kismat hai, isliye anant model me bhi thoda loss rehta hai:

$$\hat{y}(N) = c + a \cdot N^{-b}, \qquad c \ge 0, \; a \ge 0$$

`sizes[j]` `weights[j]` baar train hua, aur `losses[j]` mean loss hai. Law ka error hai

$$E = \sum_{j} w_j \left( y_j - c - a \cdot N_j^{-b} \right)^2$$

Exponent $b$ diye gaye list `powers` se aana chahiye. List ke har $b$ ke liye best law wo $c \ge 0$, $a \ge 0$ jodi hai jiska $E$ sabse kam ho. Phir exponents compare karo:

- $E^{\star}$ sabse kam error ho. $E^{\star}$ se $10^{-9}$ ke andar har error uske **barabar** hai.
- Flat law $a = 0$ barabar walon me ho, to use chuno aur $b = 0$ batao.
- Warna barabar walon me **sabse chhota** $b$ chuno.

**`find_the_floor(sizes, losses, weights, powers, big)` likho.** Pehle chaar 1-D float arrays hain, aur `powers` badhte order me. Chune law ke **chaar numbers return karo:** $b$, floor $c$, predicted loss $\hat{y}(big)$ aur error $E$. Inputs ko mat badalna.
