Booth-average wale rule ka k-fold validation `R` shuffles mein se har ek par ek baar chalao, aur scores, unka average aur spread batao.

Row `i` booth `booth[i]` ki hai aur `packets[i]` dikhati hai. `orders` ki har line ek shuffle hai: mili hui list ki jagah `p` par row `orders[r][p]` hai. Jagahein aur rows 0 se gini jaati hain.

Har shuffle $r$ ke liye:

1. Mili list ko taash ki tarah baanto: jagah `p` wali row pile `p mod k` mein.
2. Har pile ek baar test pile hai, baaki saari milkar train pile. Test row ka guess $\hat{y}_i$ usi booth ki **train** rows ka average hai. Train pile mein us booth ki koi row na ho to guess uski **saari** rows ka average hai.
3. Ab har row ka ek guess hai. Shuffle ka score hai

$$S_r = \sqrt{\frac{1}{n} \sum_{i} (y_i - \hat{y}_i)^2}$$

$y_i$ `packets[i]` hai. Phir `R` scores ka average $\bar{S}$ aur spread lo

$$\text{spread} = \sqrt{\frac{1}{R - 1} \sum_{r} (S_r - \bar{S})^2}$$

Sirf ek shuffle ho (`R = 1`) to spread `0` hai.

**`score_shuffles(booth, packets, orders, k)` likho.** `booth` aur `packets` `n` lambai ke 1-D integer arrays hain, `orders` `R` rows aur `n` columns wala 2-D integer array. **`R` scores ka 1-D array, unka average aur spread return karo.** Inputs mat badalna. 200 piles ho sakti hain, aur saare shuffles milakar 160,000 rows.
