Aisa program theek karo jo batch ko **pieces** mein leta hai aur **poore** batch ka loss aur gradients dena chahiye. Network hai

$$Z = X W_1 + b_1, \quad H = \max(0, Z), \quad S = H W_2 + b_2$$

`X` `(n, d)`, `W1` `(d, h)`, `b1` `(h,)`, `W2` `(h, k)`, `b2` `(k,)`. ReLU ka theek 0 par slope 0. Scores $s$ aur sahi class $y$ wali row ke liye (natural log):

$$\ell = -\log \frac{e^{s_y}}{\sum_j e^{s_j}}$$

`y = -1` wali row ka label nahi: wo **ignore** hoti hai. $C$ **poore batch** ki baaki saari rows ho to:

$$L = \frac{1}{|C|} \sum_{i \in C} \ell_i + \frac{\lambda}{2} \left( \text{sum of squares of } W_1 + \text{sum of squares of } W_2 \right)$$

$\lambda$ `lam` hai. Har row ignore ho to pehla hissa 0.

`sizes` har piece ki rows ki ginti, row order mein. Ye sirf batata hai kaam kaise kata: $L$ aur uske gradients is par nirbhar nahi.

Barabar pieces aur har row labelled ho to jawab sahi. Warna galat, aur kabhi `nan`.

**`step_gradient(X, y, W1, b1, W2, b2, sizes, lam)` theek karo.** **$L$ aur uske gradients** `dW1`, `db1`, `dW2`, `db2` **return karo**, har ek apne array ke shape mein. Inputs mat badalna.
