Ek phal wali ko aisa app chahiye jo photo se aam ka weight bataye. Uske paas chunne ke liye `K` penalties hain. Har penalty ke liye model `B` baar train hua, har baar ek alag random tokri par, aur har trained model ne wahi `n` aam guess kiye. Taraazu ki reading bhi thodi hilti hai, isliye har aam `R` baar tola gaya.

Penalty $k$ ke liye $g_{b,i}$ model $b$ ka aam $i$ ke liye guess hai, aur $r_{a,i}$ taraazu ki reading $a$ hai. $\bar g_i$ `B` models ka mean guess hai aur $\bar r_i$ `R` readings ka mean hai. Har mean seedhi ginti se divide hota hai.

- **Noise**: ek aam ki readings kitni bikhri hain, $\frac{1}{nR} \sum_{i,a} (r_{a,i} - \bar r_i)^2$. Ye har penalty ke liye same hai.
- **Squared bias**: mean guess kitna door hai, $\frac{1}{n} \sum_{i} (\bar g_i - \bar r_i)^2$.
- **Variance**: models aapas mein kitna alag bolte hain, $\frac{1}{nB} \sum_{i,b} (g_{b,i} - \bar g_i)^2$.
- **Total error**: har guess usi aam ki har reading ke saamne, $\frac{1}{nBR} \sum_{i,b,a} (g_{b,i} - r_{a,i})^2$.

**`split_error(guesses, scale)` likho.** `guesses` ki shape `(K, B, n)` hai aur `scale` ki shape `(R, n)`. Teen cheezein return karo: noise (ek number), shape `(K, 3)` ka array jismein har penalty ka squared bias, variance aur total error ho, aur sabse achhi penalty ka number, ginti 1 se. Sabse achhi wo hai jiska total error sabse kam hai; jin penalties ka total sabse kam wale se zyada se zyada `0.000001` upar ho, unmein se pehli lo. Inputs ko mat badalna.

`B` aur `R` itne bade ho sakte hain ki guess aur reading ke saare pairs ka array memory mein nahi aata.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
