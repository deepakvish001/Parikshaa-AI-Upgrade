Teen Kone school fair ka ek chhota board game hai, jisme `A` chaalein ho sakti hain. Program har chaal se pehle aage dekhta hai. Wo har chaal ke liye ek pehle andaaze se shuru karta hai, aur ginta hai ki har chaal ko kitni baar dekha. Uski search ke sabse upar ke do kadam tumhare hain, ek saath `B` boards ke liye.

**Search se pehle: andaaze mein noise milao.** Taaki program wo chaalein bhi aazmaye jin par use bharosa nahi, andaaze mein noise milaya jaata hai. Sirf legal chaalein ginni hain:

- Illegal chaalon par `prior` ko 0 karo aur sum se baanto, taaki har board ki row ka jod 1 ho. Agar sum 0 ho, to board ki har legal chaal ko barabar hissa do. Ise $P$ kaho.
- `noise` ke saath bilkul yahi karo. Ise $D$ kaho.
- Mila hua andaaza hai

$$M = (1 - \varepsilon) \cdot P + \varepsilon \cdot D$$

**Search ke baad: dekhne ki ginti ko chance mein badlo.** Chaal $a$ ko $N_a$ baar dekha gaya aur board ka apna temperature $\tau$ hai, to chaal $a$ ka chance hai

$$\pi_a = \frac{N_a^{1 / \tau}}{\sum_{b} N_b^{1 / \tau}}$$

- Jab $\tau = 0$ ho, to **sabse zyada** dekhi gayi chaalein chance ko barabar baantti hain, aur baaki sabko 0 milta hai.
- Jis chaal ko 0 baar dekha, use hamesha 0 milta hai. Par agar board ki koi bhi chaal nahi dekhi gayi, to $\pi$ us board ki $M$ wali row hai.

Temperature `0.0001` jitna chhota ho sakta hai aur ginti ek million tak, aur jawab phir bhi sahi hona chahiye.

**`root_policy(prior, noise, legal, visits, eps, tau)` likho.** Pehle chaar ki shape `(B, A)` hai; `legal` mein 0 aur 1 hain, `tau` ki shape `(B,)` hai aur `eps` ek number hai. `M` aur $\pi$ return karo, dono ki shape `(B, A)`. Inputs ko mat badalna.
