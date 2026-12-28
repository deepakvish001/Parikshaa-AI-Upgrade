Ek model har school team ko score $s$ deta hai. 0 se upar score matlab "relay final tak pahunchegi", 0 se neeche matlab "nahi pahunchegi". Sach **side** $y$ mein hai: jo team final tak pahunchi uske liye `1`, jo nahi pahunchi uske liye `-1`. Isliye model sahi ho to $y \cdot s$ positive hota hai, aur model jitna pakka ho utna badhta hai.

Is loss ko sirf sahi side kaafi nahi. Ise kam se kam ek **margin** $m$ se sahi hona chahiye. Margin tak jitna kam pada, wo gap hai:

$$g_i = m - y_i \cdot s_i$$

Jis row mein $g_i > 0$ ho wo **pay karti hai**: plain form mein $g_i$, squared form mein $g_i^2$. Jis row mein $g_i \le 0$ ho wo kuch nahi deti. Loss saari `n` rows ka mean hai, unka bhi jo kuch nahi detin.

**`margin_bill(score, side, margin, squared)` likho.** `score` aur `side` `(n,)` shape ke float arrays hain, `margin` ek number hai aur `squared` `True` ya `False` hai. Teen cheezein return karo:

- mean loss
- pay karne wali rows ki ginti
- `(n,)` shape ka array jisme har score ke liye mean loss ka slope ho, $\partial\,\text{mean} / \partial\,s_i$

Jo row kuch nahi deti uska slope 0 hai, aur jo row theek margin par hai uska bhi. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
