Ek driving school ke paas learner ke licence test pass karne ke chance ka model hai. Learner `d` features ki list $x$ hai, jaise sadak par ghante. Weights $w$ aur constant $b$ pata hain:

$$p = \frac{1}{1 + e^{-(w \cdot x + b)}}$$

Yahan $w \cdot x$ weight guna feature ka sum hai. School test tabhi book karta hai jab $p$ kam se kam **cut** $q$ ho, jo 0 aur 1 ke beech ka number hai aur 0.5 hona zaroori nahi. Jin feature lists par theek $p = q$ hai, wo milkar ek seedha **border** banati hain: 2 features ke liye line, 3 ke liye plane.

Har learner ke liye school do baatein poochta hai.

1. Learner border se kitna door hai? Ye features ki space mein sabse chhoti seedhi doori hai: $p > q$ ho to positive, $p < q$ ho to negative, border par 0.
2. Agar sirf **ek** feature badal sakta ho, to kaunsa feature size mein sabse chhote badlaav se border tak pahunchta hai, aur usmein kya jodna hoga? Har learner ke liye ye wahi feature nikalta hai. Agar kai features barabar achhe hon, to **sabse chhote index** wala lo, ginti 0 se.

**`cross_the_line(w, b, q, x)` likho.** `w` ka shape `(d,)` hai aur kam se kam ek weight 0 nahi hai, `b` aur `q` floats hain, aur `x` ka shape `(n, d)` hai, har learner ki ek row. Signed distances return karo, shape `(n,)`; feature ka index, ek poora number; aur us feature mein kya jodna hai, shape `(n,)`, sign ke saath. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
