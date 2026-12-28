Ek tool film ke subtitle ke har word par nishaan lagata hai. Word ko samajhne ke liye use pata hona chahiye ki pehle kya aaya **aur** baad mein kya aata hai. Isliye har row par do readers chalte hain: ek baayein se daayein, ek daayein se baayein. Dono ke apne weights `(W, U, b)` hain aur dono zeros ki state se shuru karte hain. Reader ka ek step ye hai

$$h = \tanh(x W + h_{prev} U + b)$$

Row `i` mein shuru ke `lengths[i]` words asli hain; unke baad ki jagahen padding hain jinme bache-khuche numbers hain. Baayein se daayein wala reader row ke pehle word se shuru karta hai. Daayein se baayein wala reader row ke **apne aakhri asli word** se shuru karta hai. Padding kisi ko bhi chhoo nahi sakti.

**`both_ways(X, lengths, ahead, back, V)` likho.** `X` ka shape `(N, T, D)` hai. `ahead` mein baayein se daayein wale reader ke `W (D, F)`, `U (F, F)`, `b (F,)` hain. `back` mein doosre ke `W (D, B)`, `U (B, B)`, `b (B,)` hain. Jagah `t` ke word ke liye **usi word par** bani do states jodo, pehle `ahead` ($F$ numbers), phir `back` ($B$ numbers), aur `(F+B, K)` shape ke `V` se multiply karo:

$$s_t = [h^{ahead}_t,\ h^{back}_t] \cdot V$$

Scores return karo, shape `(N, T, K)`, **padding par zeros** ke saath. Length 0 bhi ho sakti hai. Inputs ko mat badalna. Jagahon par loop chala sakte ho, par rows par nahi.
