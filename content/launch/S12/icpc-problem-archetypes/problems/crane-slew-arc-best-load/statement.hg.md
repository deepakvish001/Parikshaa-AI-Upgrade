**Crane ke ek swing se uthaye gaye loads ke score ka sabse bada total batao.**

- Crane `(0, 0)` par hai. Load `i` `(x[i], y[i])` par hai aur uska score `w[i]` hai, achhe load ka positive aur galat ka negative. Kul `n` loads hain.
- Jib pehle **kisi bhi direction** me ghumayi ja sakti hai, sirf poore degrees nahi. Phir wo counterclockwise angle `T` ghoomkar ruk jaati hai.
- Wo har us load ko utha leti hai jiski crane se direction ghoome hue hisse me hai, **shuru aur aakhri direction bhi shaamil**. Wo kisi load ko chhod nahi sakti.
- Swing na karne ka faisla bhi le sakte ho, tab total 0 hai.
- `T` ek point `(a, b)` se diya gaya hai: ye positive x-axis se `(a, b)` ki direction tak ka counterclockwise angle hai, kam se kam 0 aur 360 degree se kam.

Function `bestSwing(a, b, xs, ys, ws)` likho (Python aur C me: `best_swing`).
