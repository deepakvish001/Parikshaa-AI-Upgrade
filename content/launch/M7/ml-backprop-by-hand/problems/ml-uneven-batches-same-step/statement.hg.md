Bikaner mein Charulata ki mithai ki dukaan apni trays ko ek chhote network se jaanchti hai. Batch uske purane computer ke liye bahut bada hai, isliye program rows ko **tukdon** mein leta hai, ek ke baad ek. Editor wala program yahi karne ke liye bana hai, par wo kharab hai.

`X` ka shape `(n, d)` hai, har tray ki ek row. Network ye hai

$$Z = X W_1 + b_1, \quad H = \max(0, Z), \quad S = H W_2 + b_2$$

jahan `W1` ka shape `(d, h)`, `b1` ka `(h,)`, `W2` ka `(h, k)` aur `b2` ka `(k,)` hai. Maximum hi ReLU hai; theek 0 par uska slope 0 hai. Ek tray ke scores $s$ aur sahi class $y$ hon to uska loss hai

$$\ell = -\log \frac{e^{s_y}}{\sum_j e^{s_j}}$$

natural log ke saath. Jis tray ka `y = -1` hai uska label abhi nahi aaya: wo **ignore** hoti hai aur uska koi loss nahi. $C$ **poore batch** ki baaki sab trays ka set hai aur $|C|$ unki ginti. Is step ka loss hai

$$L = \frac{1}{|C|} \sum_{i \in C} \ell_i + \frac{\lambda}{2} \left( \text{sum of squares of } W_1 + \text{sum of squares of } W_2 \right)$$

Doosra hissa bade weights par penalty hai (dono tables ke squares ka sum); $\lambda$ number `lam` hai. Agar har tray ignore ho, to pehla hissa 0 hai.

`sizes` batata hai ki har tukde mein kitni rows hain, rows ke hi kram mein. Ye sirf kaam ka batwara hai: $L$ aur uske gradients is par nirbhar nahi karte.

Charulata ko ye dikhta hai: tukde ek size ke hon aur har tray par label ho, to jawab sahi aate hain. Baaki dinon mein galat aate hain, aur kabhi kabhi `nan` dikhta hai.

**`step_gradient(X, y, W1, b1, W2, b2, sizes, lam)` ko theek karo.** $L$ aur uske gradients `dW1`, `db1`, `dW2`, `db2` return karo, har ek apne array ke shape mein. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
