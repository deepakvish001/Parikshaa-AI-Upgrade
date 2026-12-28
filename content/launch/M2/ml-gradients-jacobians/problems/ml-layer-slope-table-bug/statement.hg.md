Neural network ki ek chhoti layer `n` inputs ko `m` outputs mein badalti hai:

$$y = \tanh(W x + b)$$

`W` ka shape `(m, n)` hai, `x` ki length `n` hai aur `b` ki length `m`. **Jacobian** iske saare slopes ki table hai. Usme **har output ki ek row** aur **har input ka ek column** hota hai, isliye uska shape `(m, n)` hai:

$$J_{ij} = \frac{\partial y_i}{\partial x_j}$$

Starter mein ek program hai jise ye table bharni chahiye, ek baar mein ek input ko hila kar: `H = 0.00001` upar, `H` neeche, aur outputs ke badlaav ko `2H` se divide karke. Wo bina error ke chalta hai, par **galat** hai. 3 inputs aur 2 outputs wali layer ke liye wo 3 rows aur 2 columns lautata hai, aur usme har number haath se nikale jawab ka lagbhag aadha hota hai.

**`slope_table(W, b, x)` ko theek karo** taaki wo `x` par Jacobian return kare, shape `(m, n)` ka float array. Jab wo laute, tab `W`, `b` aur `x` mein pehle wale hi numbers hone chahiye; program jaanchne ke liye call ke baad `x` print karta hai. `layer(W, b, x)` tumhare liye taiyaar hai. Hilane wala tareeka tolerance ke liye kaafi sahi hai, aur exact formula bhi chalega.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
