`slope_table(W, b, x)` ko theek karo taaki wo `x` par `tanh` layer ka sahi Jacobian lautaye.

$$y = \tanh(W x + b)$$

`W` ki shape `(m, n)`, `x` ki lambai `n`, `b` ki `m`. **Jacobian** me **har output ki row** aur **har input ka column** hota hai:

$$J_{ij} = \frac{\partial y_i}{\partial x_j}$$

Starter ek ek input ko `H = 0.00001` se upar aur neeche hilata hai aur outputs ke badlav ko `2H` se divide karta hai. Bina error chalta hai par **galat** hai: 3 inputs aur 2 outputs par 3 rows aur 2 columns deta hai, aur har number haath ke check ka lagbhag aadha.

**`slope_table(W, b, x)` theek karo** taaki wo **shape `(m, n)` ka float array return kare**. Return par `W`, `b`, `x` me pehle wale numbers hi hon; program call ke baad `x` print karta hai. `layer(W, b, x)` taiyaar hai. Nudging kaafi exact hai, aur exact formula bhi accept hota hai.

Aas paas ka program cases padhta hai aur results print karta hai.
