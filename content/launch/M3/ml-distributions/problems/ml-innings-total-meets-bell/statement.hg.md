`n` balls ke total ki exact distribution ko normal approximation se compare karo.

`counts[r]` balls ne theek $r$ run diye, $r = 0, \dots, m$, to ek ball $r$ run `counts[r]` bata sum chance se deti hai. Balls independent hain; $S$ `n` balls ka total aur $F(s)$ us total ke zyada se zyada $s$ hone ka exact chance. Approximation same mean $M$ aur standard deviation $D$ wala normal hai, $s + 0.5$ par:

$$\text{gap} = \max_{s = 0, 1, \dots, n \cdot m} \left| F(s) - \Phi\left(\frac{s + 0.5 - M}{D}\right) \right|$$

$\Phi(z)$ standard normal CDF hai.

**`bell_gap(counts, n)` likho.** `counts` poore numbers ka 1-D array hai.

**$M$, $D$ aur gap return karo.** Har ball same run de to $D = 0$: gap `0.0` return karo. Input ko mat badalna.

`n` 2000 ho sakta hai, lagbhag 16000 totals, to tez hona chahiye. Starter me `bell_cdf(z)` hai jo array ke har number ka $\Phi$ deta hai.
