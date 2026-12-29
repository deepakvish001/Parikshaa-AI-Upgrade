**Masked autoencoder** ki masking, restoring aur loss karo.

Photo mein `P` numbers wali `N` tiles hain.

**1. Chuno.** Sabse **chhote** `noise` wali `keep` tiles dikhti rehti hain; baaki chhupi (tie: chhota index pehle).

**2. Restore.** `enc` mein `d` numbers ki `keep` rows hain, **badhte noise ke order mein**. Photo order mein `N` rows wali $F$ banao: dikhti tile ko `enc` ki uski row, har chhupi ko row `hole`.

**3. Guess.** $h_i$, $F_{i-1}$, $F_i$, $F_{i+1}$ ka mean hai (na maujood ends chhodo). $\hat{y}_i = h_i W$, `W` = `dec` `(d, P)`.

**4. Target.** Har tile $x_i$ apne mean $\mu_i$ aur variance $\sigma_i^2$ se normalise hoti hai (`P - 1` se divide):

$$y_i = \frac{x_i - \mu_i}{\sqrt{\sigma_i^2 + 10^{-6}}}$$

**5. Loss.** `P` pixels par $(\hat{y}_i - y_i)^2$ ka mean, phir sirf **chhupi** tiles par mean; koi chhupi na ho to 0.

**`hidden_loss(tiles, noise, keep, enc, hole, dec)` likho.** Shapes `(N, P)`, `(N,)`, whole number, `(keep, d)`, `(d,)`, `(d, P)`. Photo order mein `N` numbers (chhupi 1, dikhti 0, baaki kuch nahi) aur loss return karo. Inputs ko mat badalna.
