Network kuch seekhe usse pehle uske weights random numbers hote hain. Ek volume knob socho: bahut kam ho to signal mar jaata hai, bahut zyada ho to cheekhta hai. Sahi volume is par depend karta hai ki layer kitne numbers leti hai aur kitne deti hai.

Ek dense layer `n_in` numbers ko `n_out` numbers mein badalti hai. Uske weights `(n_out, n_in)` shape ki table hain: **har output ke liye ek row**. `rule` batata hai ki weights ka variance (spread ka square) kitna hona chahiye:

- `lecun`: $v = \frac{1}{n_{in}}$
- `xavier`: $v = \frac{2}{n_{in} + n_{out}}$
- `he`: $v = \frac{2}{n_{in}}$

Tumhe bane banaye random numbers `raw` milte hain, jinki shape pehle se `(n_out, n_in)` hai. `form` batata hai ki wo kis tarah ke hain:

- `normal`: `raw` ka mean 0 aur variance 1 hai. Har number ko $\sqrt{v}$ se multiply karo.
- `uniform`: `raw` 0 aur 1 ke beech barabar phaila hai. Use aise kheencho ki 0 ban jaaye $-a$, 1 ban jaaye $+a$ aur 0.5 ban jaaye 0, jahan $a = \sqrt{3v}$. Jo numbers $-a$ se $a$ tak barabar phaile hon, unka variance theek $v$ hota hai.

**`start_weights(raw, rule, form)` likho.** `raw` 2-D float array hai, `rule` aur `form` upar wale words hain. Weights ko usi shape ke naye array mein return karo. `raw` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
