Ek bus company pahadi road par bus ki speed `d` readings se predict karti hai. Har reading kisi sensor ki hai: `group[j]` us sensor ka number hai jo reading `j` deta hai. Company ko kam readings aur kam sensors chahiye, isliye weights `w` ki cost ke do hisse hain, miss aur penalty:

$$F(w) = \frac{1}{2n}\|Xw - y\|^2 + R(w)$$

$$R(w) = a \sum_j |w_j| + \frac{b}{2} \sum_j w_j^2 + c \sum_g \|w_g\|$$

Yahan $w_g$ mein sensor $g$ ke weights hain, aur $\|\cdot\|$ squares ke jod ka square root hai. $R$ mein kone hain, isliye seedha descent theek zero par nahi rukta. Hum is tarah train karte hain. Sab weights 0 se shuru karo aur `rounds` rounds karo. Ek round mein do kadam hain:

1. Sirf miss ka use karo: $v = w - \text{step} \cdot \nabla$, jahan $\nabla$ abhi ke $w$ par $\frac{1}{2n}\|Xw - y\|^2$ ka slope hai.
2. Naya $w$ wo row $z$ hai jiske liye ye value sabse chhoti hai:

$$\frac{1}{2 \cdot \text{step}} \|z - v\|^2 + R(z)$$

Doosre kadam ka ek exact jawab hota hai. Use haath se nikalo aur code karo; chhote steps se mat dhoondho.

**`train(X, y, group, step, a, b, c, rounds)` likho.** `X` shape `(n, d)` ka float array hai, `y` shape `(n,)` ka float array, `group` shape `(d,)` ka integer array. Ek sensor ki readings ka saath saath hona zaroori nahi, aur kuch sensor numbers ki koi reading nahi bhi ho sakti. `a`, `b` aur `c` 0 ho sakte hain. Aakhri `w`, shape `(d,)`, aur $F(w)$ return karo. Inputs ko mat badalna.
