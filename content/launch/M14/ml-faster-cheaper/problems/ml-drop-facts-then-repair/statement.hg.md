Linear model se features ek-ek karke hatao, har baar baaki ko dobara fit karke.

**`trim_weights(X, y, cut)` likho.** `X` `(n, d)`, `y` length `n`, `cut` 1 se `d`. Row ka guess $\sum_j w_j x_j$ hai (koi constant nahi):

$$E(w) = \frac{1}{n} \sum_{i=1}^{n} \Big( \sum_{j=1}^{d} w_j X_{ij} - y_i \Big)^2$$

$E$ ko sabse chhota karne wale weights se shuru karo. Phir `cut` **rounds**:

- Har chalte fact ke liye socho use hata dein: uska weight hamesha ke liye 0 aur **baaki chalte weights dobara fit** hote hain $E$ minimise karne ko. Uska **rise** = naya sabse chhota $E$ minus round se pehle ka sabse chhota $E$.
- Sabse chhote rise wala fact hatao. Sabse chhote se `0.0000001` tak upar wale rises barabar; **sabse chhota** fact number hatao.

**Teen cheezein return karo:** hataye facts order mein (0 se), har round ka rise, aur final weights (length `d`, hataye facts par 0). Saare hat jaayein to saare weights 0. Inputs ko mat badalna.

`X` ke columns hamesha independent hain. Sabse bade cases har round mein har fact ke liye dobara fit karne ke liye bahut bade hain.
