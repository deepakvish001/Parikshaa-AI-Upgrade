Ek speech group ke paas Maithili ke liye ek purana aur ek naya model hai. Dono **wahi** `n` clips sunenge. Ek clip par, baaki clips se independent:

- `p` chance se sirf naya model sahi hai,
- `q` chance se sirf purana model sahi hai,
- warna dono sahi hain ya dono galat.

$b$ un clips ki ginti hai jahan sirf naya model sahi hai, $c$ jahan sirf purana, aur $d = b + c$. Report mein ye test lagega. Fair coin ke $d$ throws mein heads ki ginti $X$ ho; tab

$$\text{pvalue} = \min(1,\ 2 \cdot P(X \ge \max(b, c)))$$

($d = 0$ ho to ye 1 hai). Naya model behtar **saabit** hota hai jab $b > c$ ho aur pvalue `alpha` ke barabar ya kam ho.

$$\text{power}(n) = P(\text{the new model is proved better with } n \text{ clips})$$

**`clips_needed(p, q, alpha, want, cap)` likho.** 1 se `cap` tak ka sabse chhota `n` return karo jiske liye $\text{power}(n) \ge$ `want` ho, aur us `n` par power. Aisa koi na mile to `-1` aur `cap` par power return karo.

Power formula ki exact value honi chahiye, andaaza nahi.
