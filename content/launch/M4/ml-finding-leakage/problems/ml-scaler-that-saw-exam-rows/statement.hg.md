Naapo ki jab scaler test rows se bhi seekhta hai to scale ki hui **test** rows kitni badalti hain.

Scaler kuch rows se har column ke do numbers seekhta hai: mean $\mu$ aur spread $\sigma$, jahan $r$ un rows ki ginti hai:

$$\mu = \frac{1}{r} \sum_{i=1}^{r} x_i, \qquad \sigma = \sqrt{\frac{1}{r} \sum_{i=1}^{r} (x_i - \mu)^2}$$

Phir value $x$ ban jaati hai $z = (x - \mu) / \sigma$. Jis column mein scaler ki seekhne wali saari values **barabar** hon, wahan wo $\sigma = 1$ leta hai.

Test rows do baar scale hoti hain:

- Asha ka scaler sirf train rows se seekhta hai;
- Bharat ka scaler saari rows se seekhta hai, train aur test milakar.

Column $j$ ka shift test rows par dono ke results ke beech sabse badi doori hai:

$$\text{shift}_j = \max_{i \in \text{test}} |z^{Asha}_{ij} - z^{Bharat}_{ij}|$$

**`scaler_shift(train, test)` likho.** Dono 2-D float arrays hain, columns barabar (har student ki ek row). Har column ke shift wala **1-D array return karo**. Inputs mat badalna.
