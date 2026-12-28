Text khud thoda chance ka khel hai, isliye anant bade model ka bhi kuch loss bachta hai. Saada power law bahut bade size par 0 loss ka vaada karta hai. Behtar law mein ek **floor** $c$ hota hai:

$$\hat{y}(N) = c + a \cdot N^{-b}, \qquad c \ge 0, \; a \ge 0$$

Ek team ne `n` sizes train kiye. `sizes[j]` ko `weights[j]` baar train kiya gaya, aur `losses[j]` unka mean loss hai. Law ki error ye hai:

$$E = \sum_{j} w_j \left( y_j - c - a \cdot N_j^{-b} \right)^2$$

Exponent $b$ di hui list `powers` se hi aana chahiye. List ke har $b$ ke liye sabse achhi law wo joda $c \ge 0$, $a \ge 0$ hai jiska $E$ sabse chhota ho. Phir exponents ko milao:

- $E^{\star}$ sabse chhoti error hai. Jo error $E^{\star}$ se $10^{-9}$ ke andar ho, wo uske **barabar** maani jaati hai.
- Agar flat law $a = 0$ barabar walon mein hai, to use chuno, aur $b = 0$ batao.
- Warna barabar walon mein **sabse chhota** $b$ chuno.

**`find_the_floor(sizes, losses, weights, powers, big)` likho.** Pehle chaar 1-D float arrays hain, aur `powers` badhte kram mein hai. Chuni hui law ke chaar numbers return karo: $b$, floor $c$, andaaze wala loss $\hat{y}(big)$ aur error $E$. Inputs ko mat badalna.
