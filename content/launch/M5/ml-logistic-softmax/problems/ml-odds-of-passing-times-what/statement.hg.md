Logistic model ke weights pata hain par constant nahi; nikaalo ki kuch features badalne par har student ke pass hone ke odds aur chance kaise badalte hain.

$$\log\left(\frac{p}{1 - p}\right) = b + w_1 x_1 + w_2 x_2 + \dots + w_d x_d$$

$\frac{p}{1 - p}$ ko **odds** kehte hain: aise 4 mein se 3 students pass hon to $p$ 0.75 aur odds 3. Logarithm natural hai. Weights `w` pata hain, par constant $b$ aur purane features kho gaye. `n` students mein se har ek ka purana chance aur socha hua **badlaav** pata hai: 2 ghante zyada padhai, 1 mock test kam, wagairah.

**`after_the_change(w, p, change)` likho.** `w` ka shape `(d,)`, `p` ka `(n,)` aur `change` ka `(n, d)`: row `i` mein student `i` ke har feature mein kya judta hai. `(n,)` shape ke **do arrays return karo**: odds jis number se guna hote hain, aur naya chance.

Theek 0 ya theek 1 wala chance waisa hi rehta hai, badlaav kuch bhi ho; uska multiplier baakiyon ki tarah `w` aur `change` se nikalta hai. Inputs mat badalna.
