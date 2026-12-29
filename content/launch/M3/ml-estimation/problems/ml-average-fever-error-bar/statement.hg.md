Har column ke liye mean, uska standard error aur interval mean ± `z` guna error lautao.

Har **column** ek clinic hai aur har **row** uske `n` patients me se ek. Values $x_1, \ldots, x_n$ aur mean $\bar{x}$ ke liye:

$$s = \sqrt{\frac{1}{n - 1} \sum_{i=1}^{n} (x_i - \bar{x})^2}$$

Average ka **error** $e$ $s^2$ ko **$n$ se divide** karke uska square root hai (patients independent hain).

**`error_bars(X, z)` likho.** `X` `n` rows aur `d` columns ka 2-D float array hai.

**`d` rows aur 4 columns ka 2-D array return karo:** $\bar{x}$, $e$, $\bar{x} - z e$, $\bar{x} + z e$.

`n = 1` par $e$ ko `-1` likho aur dono ends average hi rakho. Input ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
