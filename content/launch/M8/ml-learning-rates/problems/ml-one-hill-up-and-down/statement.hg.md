Ek training run apne rate ko cycling ke ek din ki tarah plan karta hai: ek chadhai, phir lambi dhalaan jo shuruaat se bhi bahut neeche khatam hoti hai. Momentum ulta chalta hai: jahan rate zyada hai, wahan wo kam hai.

Steps ke number $0, 1, \ldots, T-1$ hain, $T$ = `total`. Step $P$ = `peak` chadhai ki choti hai. Raaste ka har hissa value $a$ se value $b$ tak ek hi jaisa smooth glide hai:

$$g(a, b, f) = b + (a - b) \cdot \frac{1 + \cos(\pi f)}{2}$$

Yahan $f$ raaste ka wo hissa hai jo ho chuka: glide ke pehle step par $0$, uske aakhri step par $1$.

- `start = top / start_div` aur `end = start / end_div`.
- **Upar**, steps $0$ se $P$: rate `start` se `top` tak jaata hai, momentum `high` se `low` tak.
- **Neeche**, steps $P$ se $T-1$: rate `top` se `end` tak jaata hai, momentum `low` se wapas `high` tak.

Editor ka program yahi karna chahta hai, par uske log mein do problems dikhti hain. Aakhri step ka rate `end` nahi hai. Aur choti ke theek agle step mein loss uchhal jaata hai, jabki wahan rate lagbhag badla hi nahi.

**Dono galtiyan dhoondho aur `one_hill(top, total, peak, start_div, end_div, high, low, asked)` ko theek karo.** `asked` step numbers ka 1-D integer array hai, kisi bhi kram mein, repeat ke saath. Utni hi lambai ke do float arrays return karo: un steps ke rates aur momenta.

Rates $10^{-4}$ ki unit mein gine gaye hain, yaani `top = 30` ka matlab 0.003 hai. Kuch convert nahi karna hai.
