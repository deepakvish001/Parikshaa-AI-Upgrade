Purani cycles bechne wali ek dukaan $d$ ishaaron se bhaav ka andaza lagana chahti hai, jaise umar aur haalat. Cycle $i$ ka andaza $\hat{y}_i = b + w_1 x_{i1} + \ldots + w_d x_{id}$ hai. Yahan $x_{ij}$ cycle $i$ ka ishaara $j$ hai, $w_j$ us ishaare ka weight hai, aur $b$ base price hai. Andaze kitne kharab hain, ye ek number batata hai, **loss**: saari $n$ cycles par galti ke square ka average, jahan $y_i$ cycle $i$ ka asli bhaav hai.

$$L = \frac{1}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i)^2$$

Is baar sabse achhe numbers solve nahi karne hain. $b = 0$ aur saare $w_j = 0$ se shuru karo aur chhote steps mein dhalaan se neeche utro. Har disha mein loss ki dhalaan ye hai

$$\frac{\partial L}{\partial b} = \frac{2}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i)$$

$$\frac{\partial L}{\partial w_j} = \frac{2}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i) \, x_{ij}$$

Ek **step** har number mein se, $b$ mein se aur har $w_j$ mein se, `rate` guna uski apni dhalaan ghatata hai. Ek step ki saari dhalaan ek hi jagah naapi jaati hain, kuch bhi hilne se **pehle**.

**`walk_downhill(X, y, rate, steps)` likho.** `X` ka shape `(n, d)` hai aur `y` ka `(n,)`. Teen cheezein return karo: `steps` losses ka array, jisme number $k$ step $k$ se theek **pehle** ka loss hai; phir aakhri step ke baad ka `b`; phir aakhri step ke baad ke `d` weights ka array.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
