Aisa rent rule $w \cdot x + b$ seekho jo typing mistakes se na bigde: das mein se ek tak row ka rent bahut zyada ya bahut kam hai.

Flat $d$ numbers ki row $x$ hai, monthly rent $y$ hazaar rupayon mein. Cost `tube` ($\epsilon$) tak ki har miss maaf karta hai aur sirf usse upar wala hissa gintaa hai:

$$\text{cost}(w, b) = \sum_{i=1}^{n} \max(0,\ |y_i - (w \cdot x_i + b)| - \epsilon)$$

**`fair_rents(X, y, tube, X_new)` likho.** `X` ka shape `(n, d)`, `y` ka `(n,)`, `X_new` ka `(q, d)` hai. `X_new` ki har row ke rent wala **1-D array return karo**, usi kram mein. Inputs mat badalna.

**Bar:** tumhare rents $p_j$ digit-digit match hona zaroori nahi, aur koi bhi tareeka chalta hai. Judge ke paas apne rule ke rents $r_j$ hain, jiska unhi rows par upar wala cost sabse chhota hai. Case tab pass hota hai jab tumhari average miss zyada se zyada do tube ho:

$$\frac{1}{q}\sum_{j=1}^{q} |p_j - r_j| \le 2\,\epsilon$$

Har case pass hona chahiye. Columns ke size bahut alag hain: ek 2000 tak ja sakta hai aur doosra sirf 5 tak. Sabse chhoti **squared** misses wali aam line ye bar paar nahi karti.
