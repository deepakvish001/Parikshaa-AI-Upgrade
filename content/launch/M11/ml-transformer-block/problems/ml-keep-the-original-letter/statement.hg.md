Ek chitthi `L` desks se guzarti hai. Office A mein har desk chitthi phenk deti hai aur sirf apna note aage bhejti hai. Office B mein har desk apna note **usi lifafe mein daalti hai jisme mili hui chitthi hai**, aur dono aage bhejti hai. Deep networks office B ki tarah bante hain. Input ko wapas jodne ko **residual connection** kehte hain.

Desk $l$ ek chhoti layer hai jiska ek square matrix $W_l$ hai. Table $x$ mein har row ek shabd hai, aur desk ka note hai

$$f_l(x) = \tanh(x\, W_l)$$

jo har number par alag lagta hai. Dono offices ek hi table se shuru karte hain, $a_0 = b_0 = x$:

$$a_l = f_l(a_{l-1}) \qquad\qquad b_l = b_{l-1} + f_l(b_{l-1})$$

Table ka **norm** hai $\|a\| = \sqrt{\sum a_{ij}^2}$, uske **saare** numbers par ek saath. Isse pata chalta hai ki kitna signal bacha hai.

**`two_stacks(x, W)` likho.** `x` float64 array hai, shape `(T, d)`: `T` shabd, har ek mein `d` numbers. `W` float64 array hai, shape `(L, d, d)`; `W[0]` pehli desk ka hai. Teen arrays return karo: aakhri table $a_L$, shape `(T, d)`; aakhri table $b_L$, shape `(T, d)`; aur norms, shape `(2, L)`: row 0 mein $\|a_1\|, \dots, \|a_L\|$ aur row 1 mein $\|b_1\|, \dots, \|b_L\|$. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
