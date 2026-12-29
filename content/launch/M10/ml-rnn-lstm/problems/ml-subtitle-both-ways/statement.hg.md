Subtitle row ke har shabd ko bidirectional RNN se score do, taaki har shabd uske pehle **aur** baad wale shabdon se parkha jaaye. Ek reader baayein se daayein chalta hai, doosra daayein se baayein. Dono ke apne weights `(W, U, b)` hain aur dono zeros wale state se shuru karte hain. Reader ka ek step hai

$$h = \tanh(x W + h_{prev} U + b)$$

Row `i` ke aage `lengths[i]` asli shabd hain; unke baad ki jagahen padding hain jisme bache hue numbers hain. Left-to-right reader row ke pehle shabd se shuru karta hai. Right-to-left reader row ke **apne aakhri asli shabd** se shuru karta hai. Dono me se kisi ko padding nahi chhooni chahiye.

**`both_ways(X, lengths, ahead, back, V)` likho.** `X` ki shape `(N, T, D)` hai. `ahead` me left-to-right reader ke `W (D, F)`, `U (F, F)`, `b (F,)` hain. `back` me doosre ke `W (D, B)`, `U (B, B)`, `b (B,)`. Jagah `t` ke shabd ke liye **usi shabd par** bane dono states jodo, pehle `ahead` ($F$ numbers), phir `back` ($B$ numbers), aur `(F+B, K)` shape wale `V` se guna karo:

$$s_t = [h^{ahead}_t,\ h^{back}_t] \cdot V$$

**Scores return karo**, shape `(N, T, K)`, **padding par zeros** ke saath. Length 0 bhi ho sakti hai. Inputs ko mat badalna. Chaho to jagahon par loop chalao, par rows par nahi.
