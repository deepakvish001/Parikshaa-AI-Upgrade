Har learner ke liye logistic model ki decision boundary tak signed doori, aur sirf ek feature badalkar wahan pahunchne ka sabse sasta badlaav nikaalo. Learner `d` features ki list $x$ hai; $w$ aur $b$ pata hain:

$$p = \frac{1}{1 + e^{-(w \cdot x + b)}}$$

Test tabhi book hota hai jab $p$ kam se kam **cut** $q$ ho, jo 0 aur 1 ke beech ka number hai aur 0.5 hona zaroori nahi. $p = q$ wali saari feature lists ek seedha **border** banati hain: 2 features par line, 3 par plane.

1. **Doori:** feature space mein learner se border tak sabse chhoti seedhi doori: $p > q$ par positive, $p < q$ par negative, border par 0.
2. **Ek feature:** agar sirf ek feature badal sakta hai, to kaunsa sabse chhote badlaav se border tak pahunchata hai, aur usme kya jodna hoga? Har learner ke liye wahi feature hota hai. Kai barabar achhe hon to **sabse chhota index** lo, 0 se gina.

**`cross_the_line(w, b, q, x)` likho.** `w` ka shape `(d,)` hai aur kam se kam ek weight 0 nahi, `b` aur `q` floats, `x` ka shape `(n, d)`. **Return karo** signed distances, shape `(n,)`; feature ka index, poora number; aur us feature mein jo jodna hai, shape `(n,)`, sign ke saath. Inputs mat badalna.
