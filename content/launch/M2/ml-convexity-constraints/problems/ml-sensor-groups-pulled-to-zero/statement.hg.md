L1, L2 aur group penalty wale squared loss par proximal gradient descent se weights train karo.

`group[j]` reading `j` ka sensor hai. Cost:

$$F(w) = \frac{1}{2n}\|Xw - y\|^2 + R(w)$$

$$R(w) = a \sum_j |w_j| + \frac{b}{2} \sum_j w_j^2 + c \sum_g \|w_g\|$$

jahan $w_g$ sensor $g$ ke weights hain aur $\|\cdot\|$ squares ke jod ka root. Saare weights 0 se shuru karke `rounds` rounds chalao, har round me do moves:

1. $v = w - \text{step} \cdot \nabla$, jahan $\nabla$ abhi ke $w$ par $\frac{1}{2n}\|Xw - y\|^2$ ki slope hai.
2. Naya $w$ wo $z$ hai jisse ye sabse chhota ho:

$$\frac{1}{2 \cdot \text{step}} \|z - v\|^2 + R(z)$$

Doosre move ka ek exact jawab hai. Haath se nikaalo; chhote steps se search mat karo.

**`train(X, y, group, step, a, b, c, rounds)` likho.** `X` shape `(n, d)` ka float array, `y` `(n,)`, `group` shape `(d,)` ka integer array. Ek sensor ki readings paas paas hona zaroori nahi, aur kuch sensor numbers ki koi reading nahi ho sakti. `a`, `b`, `c` 0 ho sakte hain.

**Final `w` (shape `(d,)`) aur $F(w)$ return karo.** Inputs ko mat badalna.
