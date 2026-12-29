Taiyaar random numbers ko scale karke dense layer ke shuru ke weights banao.

Layer `n_in` numbers ko `n_out` banati hai. Uske weights ka shape `(n_out, n_in)` hai: **har output ki ek row**. `rule` batata hai ki unka variance kya hona chahiye:

- `lecun`: $v = \frac{1}{n_{in}}$
- `xavier`: $v = \frac{2}{n_{in} + n_{out}}$
- `he`: $v = \frac{2}{n_{in}}$

Tumhe `(n_out, n_in)` shape ke random numbers `raw` milte hain, aur `form` unka type batata hai:

- `normal`: `raw` ka mean 0 aur variance 1 hai. Har number ko $\sqrt{v}$ se multiply karo.
- `uniform`: `raw` 0 aur 1 ke beech barabar faila hai. Use aise stretch karo ki 0, $-a$ bane, 1, $+a$ bane aur 0.5, 0 bane, jahan $a = \sqrt{3v}$. Aise numbers ka variance theek $v$ hota hai.

**`start_weights(raw, rule, form)` likho.** `raw` 2-D float array hai. Weights usi shape ke naye array mein return karo. `raw` ko mat badalna.
