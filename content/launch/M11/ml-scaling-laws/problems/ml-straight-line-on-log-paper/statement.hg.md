Poora budget kharch karne se pehle ek team kai chhote models train karti hai aur unke loss dekhti hai. Loss aksar model ke size $N$ mein ek **power law** par chalta hai:

$$\hat{y}(N) = a \cdot N^{-b}$$

Yahan $a$ factor hai aur $b$ exponent. Positive $b$ ka matlab hai ki bade model ka loss kam hai.

Wahi `n` sizes `m` alag recipes se train kiye gaye. `losses` ki row `i` recipe `i` ki hai, aur column `j` `sizes[j]` ka. Kuch runs crash ho gaye: unka loss `0` likha hai, aur unhe us recipe ke fit se **bahar rakhna** hai.

Har recipe ke liye wo $a$ aur $b$ nikalo jinse **logarithms** ki squared errors ka sum sabse chhota ho, un runs par jo crash nahi hue:

$$\sum_{j} \left( \log y_j - \log \hat{y}(N_j) \right)^2$$

**`reach_the_big_run(sizes, losses, big)` likho.** `sizes` length `n` ka 1-D float array hai aur `losses` shape `(m, n)` ka float array. Length `m` ke teen 1-D arrays return karo: exponents $b$, factors $a$, aur andaaze wale losses $\hat{y}(big)$. Inputs ko mat badalna.

Logarithm ka base koi bhi ho, farq nahi padta: har base se wahi $a$ aur $b$ milte hain.
