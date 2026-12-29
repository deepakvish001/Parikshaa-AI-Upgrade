`K` penalties mein se har ek ke liye model ki error ko noise, squared bias aur variance mein baanto, aur best penalty chuno.

Har penalty par model `B` baar random baskets par train hua, aur har trained model ne wahi `n` aam guess kiye. Har aam `R` baar taula bhi gaya. Penalty $k$ ke liye $g_{b,i}$ aam $i$ par model $b$ ka guess hai aur $r_{a,i}$ taraazu ki reading $a$. $\bar g_i$ `B` models ka mean guess aur $\bar r_i$ `R` readings ka mean. Saare means sidhi ginti se bhaag hote hain.

- **Noise**: $\frac{1}{nR} \sum_{i,a} (r_{a,i} - \bar r_i)^2$. Har penalty ke liye same.
- **Squared bias**: $\frac{1}{n} \sum_{i} (\bar g_i - \bar r_i)^2$.
- **Variance**: $\frac{1}{nB} \sum_{i,b} (g_{b,i} - \bar g_i)^2$.
- **Total error**: har guess usi aam ki har reading ke saamne, $\frac{1}{nBR} \sum_{i,b,a} (g_{b,i} - r_{a,i})^2$.

**`split_error(guesses, scale)` likho.** `guesses` ka shape `(K, B, n)`, `scale` ka `(R, n)`. **Teen cheezein return karo:** noise (ek number), `(K, 3)` shape ka array jisme har penalty ka squared bias, variance aur total error, aur best penalty ka number, 1 se gina. Best ka total error sabse chhota; jinka total sabse chhote se zyada se zyada `0.000001` upar ho unme pehla lo. Inputs mat badalna.

`B` aur `R` itne bade ho sakte hain ki har guess-reading jode ka array memory mein nahi aata.
