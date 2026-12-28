**Bug dhoondo.** Ek phal wala har aam ke kuch whole numbers dekh kar meethe aam (`1`) ko khatte aam (`-1`) se alag karna seekh raha hai. Maano $x$ ek aam ke numbers hain aur $y$ uska label. Rule mein weights $w$ (har number ka ek) aur ek bias $b$ hain, shuru mein sab 0; $w \cdot x$ weight guna number ka sum hai. Aam rows ke kram mein dikhaye jaate hain, aur poori list `passes` baar dikhayi jaati hai. Har dikhaye gaye aam ke liye:

- agar $y\,(w \cdot x + b) \le 0$ ho to andaza galti hai, aur tab $w_{\text{new}} = w + y\,x$ aur $b_{\text{new}} = b + y$;
- warna $w$ aur $b$ waise hi rehte hain.

Aakhri weights aakhri kuch aamon par bahut zyada tike hote hain. Isliye phal wale ko **average rule** chahiye. Maano $T = n \cdot \text{passes}$ ye ginti hai ki aam kul kitni baar dikhaye gaye, aur $w_s$ aur $b_s$ wo weights aur bias hain jo aam number $s$ ko dikhane aur nibtane ke theek baad the. Tab

$$\bar{w} = \frac{1}{T}\sum_{s=1}^{T} w_s, \qquad \bar{b} = \frac{1}{T}\sum_{s=1}^{T} b_s$$

Saare passes hamesha kiye jaate hain, chahe kisi pass mein koi galti na ho.

Starter ke function `average_rule(X, y, passes)` ko $\bar{w}$ aur $\bar{b}$ return karne chahiye. Wo sum ko lazy tareeke se rakhta hai, taaki zyadatar steps saste hon. Wo bina error chalta hai, aur aamon ki kuch petiyon par uska jawab bilkul sahi hai. Zyadatar petiyon par wo galat hai, aur lambi training se bhi sudharta nahi.

**`average_rule(X, y, passes)` ko theek karo.** `X` integer array hai, shape `(n, d)`, aur `y` ka shape `(n,)` hai. Ek line badlo ya naya likho. Inputs ko mat badalna.
