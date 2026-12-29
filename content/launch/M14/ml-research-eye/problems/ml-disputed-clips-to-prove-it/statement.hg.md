Kam se kam kitne clips se naya model kaafi power ke saath behtar saabit hoga, nikaalo.

**`clips_needed(p, q, alpha, want, cap)` likho.** Dono models wahi `n` clips sunte hain, independently: chance `p` se sirf naya sahi, chance `q` se sirf purana, warna dono sahi ya dono galat.

$b$ = clips jahan sirf naya sahi, $c$ = sirf purana, $d = b + c$, aur $X$ = $d$ fair coin throws mein heads:

$$\text{pvalue} = \min(1,\ 2 \cdot P(X \ge \max(b, c)))$$

($d = 0$ par 1). Naya model **proved** behtar hai jab $b > c$ aur pvalue `alpha` se zyada na ho.

$$\text{power}(n) = P(\text{the new model is proved better with } n \text{ clips})$$

**1 se `cap` mein sabse chhota `n` jahan $\text{power}(n) \ge$ `want`, aur wahan ki power return karo.** Koi na ho to `-1` aur `cap` par power. Power exact honi chahiye, estimate nahi.
