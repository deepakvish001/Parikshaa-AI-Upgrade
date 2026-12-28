Ek chhota function `d` numbers ko `h` hidden numbers se guzaar kar `m` numbers banata hai:

$$a = W_1 x + b, \qquad y = W_2 \, \phi(a), \qquad \phi(a) = \log(1 + e^a)$$

Log natural hai aur $\phi$ har number par alag kaam karta hai. Maano $J$ point $x$ par saare derivatives ki table hai: isme `m` rows aur `d` columns hain, aur $J_{ij} = \partial y_i / \partial x_j$.

Do sawaal baar baar aate hain:

- **Dhakka (push).** Agar `x` disha `v` mein hilna shuru kare, to `y` kaise hilna shuru karega? Jawab $J v$ hai, `m` numbers.
- **Kheench (pull).** Agar humein outputs ke mix $u \cdot y$ se matlab hai, to wo har input ke saath kaise badalta hai? Jawab $J^\top u$ hai, `d` numbers.

**`push_and_pull(W1, b, W2, X, V, U)` likho.** Shapes hain `W1` `(h, d)`, `b` `(h,)`, `W2` `(m, h)`, `X` aur `V` `(n, d)`, `U` `(n, m)`. `X`, `V` aur `U` ki row $r$ ek saath hain, aur $J$ ko `X` ki row $r$ par lena hai. Do arrays return karo: pushes, shape `(n, m)`, aur pulls, shape `(n, d)`.

`d` aur `m` dono 14000 ho sakte hain jab `h` sirf 2 ho; tab akele $J$ ko 1.5 GB chahiye, tumhari memory se zyada. $a$ ki entries hazaaron mein ho sakti hain. Inputs ko mat badalna. Apne kaam ka muft test: har row mein $u \cdot (Jv)$ aur $v \cdot (J^\top u)$ ek hi number hain.
