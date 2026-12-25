Ek tower crane point `(0, 0)` par khadi hai. Uske aas paas `n` loads pade hain. Load `i` point `(x[i], y[i])` par hai aur uska score `w[i]` hai. Achhe load ka score positive hai aur galat load ka negative.

Crane **ek swing** karti hai. Operator pehle jib ko **kisi bhi direction** me ghuma sakta hai, sirf poore degrees nahi. Phir jib counterclockwise angle `T` ghoomkar ruk jaati hai. Jib har us load ko utha leti hai jiski crane se direction ghoome hue hisse me hai, **shuru aur aakhri direction bhi shaamil**. Wo kisi load ko chhod nahi sakti. Operator swing na karne ka faisla bhi le sakta hai, tab total 0 hai.

Angle `T` ek point `(a, b)` se diya gaya hai: ye positive x-axis se `(a, b)` ki direction tak ka counterclockwise angle hai, kam se kam 0 aur 360 degree se kam.

**Uthaye gaye loads ke score ka sabse bada total batao.**

Function `bestSwing(a, b, xs, ys, ws)` likho (Python aur C me: `best_swing`).
