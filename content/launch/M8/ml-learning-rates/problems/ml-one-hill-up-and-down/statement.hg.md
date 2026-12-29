One-cycle schedule mein **do galtiyan dhoondho**: rate ek baar chadhta hai phir apni shuruaat se bahut neeche girta hai, aur jahan rate ooncha hai wahan momentum kam hai.

Steps $0, 1, \ldots, T-1$ hain, $T$ = `total`. Step $P$ = `peak` sabse upar hai. Har hissa value $a$ se value $b$ tak same smooth glide hai:

$$g(a, b, f) = b + (a - b) \cdot \frac{1 + \cos(\pi f)}{2}$$

jahan $f$ tay kiya raasta hai: glide ke pehle step par $0$, aakhri par $1$.

- `start = top / start_div` aur `end = start / end_div`.
- **Upar**, steps $0$ se $P$: rate `start` se `top`, momentum `high` se `low`.
- **Neeche**, steps $P$ se $T-1$: rate `top` se `end`, momentum `low` se wapas `high`.

Program ke log mein aakhri step ka rate `end` nahi hai, aur top ke theek baad wale step mein loss uchhalta hai, jabki wahan rate mushkil se badla.

**`one_hill(top, total, peak, start_div, end_div, high, low, asked)` theek karo.** `asked` step numbers ka 1-D integer array hai, kisi bhi order mein, repeats ke saath. Same length ke do float arrays return karo: un steps ke rates aur momenta.

Rates $10^{-4}$ ki units mein hain, to `top = 30` matlab 0.003. Kuch convert mat karo.
