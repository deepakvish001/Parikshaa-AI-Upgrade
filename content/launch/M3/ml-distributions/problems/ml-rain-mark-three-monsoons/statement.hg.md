Ek dam office monsoon ki kai kism jaanta hai: sookha, aam, geela aur aage. Kism $j$ ke andar season ki baarish, cm mein, apne `means[j]` aur `sds[j]` (standard deviation) wali bell curve par chalti hai. Agle saal ka monsoon kis kism ka hoga, koi nahi jaanta. Purane saal har kism ko ek poora number **weight** dete hain, aur uska chance uska weight bata saare weights ka sum hai.

Isliye agle saal ki baarish zyada se zyada $x$ cm hone ka chance hai

$$F(x) = \sum_j \frac{w_j}{W} \cdot \Phi\left(\frac{x - \text{means}_j}{\text{sds}_j}\right), \quad W = \sum_j w_j$$

Yahan $w_j$ kism $j$ ka weight hai, aur $\Phi(z)$ ye chance hai ki mean 0 aur sd 1 wali bell ki value zyada se zyada $z$ ho.

Chance $q$ ke liye office ko **rain mark** chahiye: wo $x$ jiske liye $F(x) = q$. 0 aur 1 ke beech ke har $q$ ke liye aisa $x$ theek ek hi hota hai.

**`rain_marks(weights, means, sds, chances)` likho.** Pehle teen barabar lambai ke 1-D arrays hain, `weights` mein poore numbers hain. `chances` bahut saare $q$ ka 1-D float array hai, kisi bhi kram mein, shayad repeat ke saath. Unke rain marks ka array usi kram mein return karo. Model 0 se neeche ka mark bhi de sakta hai; use waisa hi return karo. Inputs ko mat badalna.

Starter mein ek taiyaar function `bell_cdf(z)` hai, jo kisi bhi shape ke array ke har number ka $\Phi$ deta hai. Ek million numbers par use lagbhag 0.1 second lagta hai, par har call ka apna thoda kharch bhi hai. 40000 tak chances ho sakte hain, isliye un sab par ek saath kaam karo.
