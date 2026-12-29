GAN ka discriminator loss, generator loss ke do roop, aur fake scores par har ek ka slope nikaalo.

**`forger_losses(real, fake)` likho.** `real` `(n,)` aur `fake` `(m,)` scores $r_i$ aur $f_j$ ke float arrays hain. Print asli hone ka discriminator ka bharosa hai

$$\sigma(s) = \frac{1}{1 + e^{-s}}$$

Uska loss:

$$L_D = -\frac{1}{n}\sum_{i=1}^{n} \log \sigma(r_i) - \frac{1}{m}\sum_{j=1}^{m} \log(1 - \sigma(f_j))$$

Generator ke do choice:

$$L_A = \frac{1}{m}\sum_{j=1}^{m} \log(1 - \sigma(f_j))$$

$$L_B = -\frac{1}{m}\sum_{j=1}^{m} \log \sigma(f_j)$$

**Is order mein return karo:** $L_D$, $L_A$, $L_B$, slopes $\partial L_A / \partial f_j$ aur slopes $\partial L_B / \partial f_j$, dono `(m,)`.

`log` natural hai. Scores `1000` aur `-1000` tak jaate hain, aur har jawab tab bhi sahi finite number hona chahiye. Inputs ko mat badalna.
