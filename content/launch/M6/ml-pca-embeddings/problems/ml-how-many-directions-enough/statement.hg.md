Singular values se wo sabse kam principal components nikaalo jinke variance ke hisse `percent` tak pahunchein.

$n$ din aur $d$ columns ki centred table ke singular values $s_1 \ge s_2 \ge \dots \ge s_r$ hain, $r = \min(n, d)$.

$$v_j = \frac{s_j^2}{n - 1} \qquad p_j = \frac{v_j}{v_1 + v_2 + \dots + v_r}$$

Sabse taakatwar se patterns lo jab tak hisse **milkar** 100 mein `percent` tak na pahunchein; kam se kam `percent / 100 - 1e-9` wala jod pahuncha maana jaata hai. $k$ patterns rakhne par har din $k$ numbers, har column $k$, aur $d$ averages store hote hain.

**`keep_enough(s, n, d, percent)` likho.** `s` $r$ lambai ka 1-D float array hai. **Chaar cheezein return karo:** variances, shares, number $k$, aur kitne numbers store hote hain. Har singular value 0 ho to saare shares 0 aur $k$ 0.
