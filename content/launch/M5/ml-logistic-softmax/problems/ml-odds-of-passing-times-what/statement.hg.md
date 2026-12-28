Ek coaching class ke paas student ke exam pass karne ke chance $p$ ka model hai. Model student ke `d` features $x_1, \dots, x_d$ (padhai ke ghante, mock tests, neend wagairah) ko apne apne weight $w_1, \dots, w_d$ se guna karke jodta hai, aur ek constant $b$ bhi jodta hai:

$$\log\left(\frac{p}{1 - p}\right) = b + w_1 x_1 + w_2 x_2 + \dots + w_d x_d$$

Number $\frac{p}{1 - p}$ ko **odds** kehte hain. Agar aise 4 mein se 3 student pass hote hain, to $p$ 0.75 hai aur odds 3 hain. Logarithm natural hai.

Class ke paas weights `w` hain, par constant $b$ aur purane features kho gaye. `n` students mein se har ek ka purana chance ab bhi pata hai, aur ye bhi ki student ab kya **badalne** wala hai: 2 ghante zyada padhai, 1 mock test kam, wagairah.

**`after_the_change(w, p, change)` likho.** `w` ka shape `(d,)` hai, `p` ka shape `(n,)` aur `change` ka shape `(n, d)`: row `i` mein wo hai jo student `i` ke har feature mein judta hai. Shape `(n,)` ke do arrays return karo: har student ke odds kis number se guna hote hain, aur naya chance.

Jo chance theek 0 ya theek 1 hai wo waisa hi rehta hai, kuch bhi badle; uska multiplier baaki sab ki tarah `w` aur `change` se nikalta hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
