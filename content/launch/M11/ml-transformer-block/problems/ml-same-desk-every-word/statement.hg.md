Letter sorting office mein har chitthi ek hi desk se guzarti hai. Transformer (chat programs ke peeche wala model) mein bhi aisi ek desk hoti hai, **feed-forward layer**: ek chhota hisaab jo har shabd par akele hota hai, aur har text ke har shabd ke liye weights wahi rehte hain.

Ek shabd `d` numbers ki list $x$ hai. Desk teen kaam karti hai:

$$m = \max(0,\ x W_1 + b_1) \qquad y = m W_2 + b_2$$

1. **Chauda karo:** $x W_1 + b_1$ mein `h` numbers hote hain, aam taur par `d` se zyada.
2. **Modo:** 0 se chhota har number 0 ban jaata hai. Yahi beech ki list $m$ hai.
3. **Patla karo:** $m W_2 + b_2$ mein phir se `d` numbers hote hain. Ise moda nahi jaata.

Beech ki `h` jagahon mein se koi jagah **soyi hui** hai jab batch ke **har text ke har shabd** ke liye $m$ mein uska number 0 ho.

**`desk_work(x, W1, b1, W2, b2)` likho.** Saare arguments float64 arrays hain: `x` ka shape `(B, T, d)` hai, yaani `T` shabdon ke `B` texts; `W1` ka shape `(d, h)`, `b1` ka `(h,)`, `W2` ka `(h, d)` aur `b2` ka `(d,)`. Shabd ek row hai, isliye wo matrix ke left mein aata hai. Saare $y$ ka array return karo, shape `(B, T, d)`, aur soyi hui jagahon ki ginti. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
