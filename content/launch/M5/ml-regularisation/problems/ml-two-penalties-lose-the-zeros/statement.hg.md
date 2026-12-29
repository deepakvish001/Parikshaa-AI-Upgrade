Proximal gradient steps wali elastic net training theek karo. Har weight ke size par penalty bekaar weights ko theek 0 tak le jaani chahiye, aur squares wali penalty milte-julte weights ko saath rakhti hai.

$$C(w) = \frac{1}{2n} \|y - Xw\|^2 + a \sum_{j=1}^{d} |w_j| + \frac{b}{2} \sum_{j=1}^{d} w_j^2, \qquad a = \lambda m, \quad b = \lambda (1 - m)$$

$X$ mein har match ki row hai, $y$ runs, $w$ $d$ weights, $n$ rows, $\lambda$ `lam` hai aur $m$ `mix`, 0 se 1. Saare weights 0 se shuru karo aur `steps` baar ye dohraao, step size $s$ = `step`:

1. Sirf $C$ ka pehla hissa (error) dekho. $w$ se uske slope ke ulta $s$ guna slope chalo. Us point ko $v$ kaho.
2. Naya $w$ wo point $u$ hai jo $\frac{1}{2s} \|u - v\|^2 + a \sum_j |u_j| + \frac{b}{2} \sum_j u_j^2$ sabse chhota kare.

Program ye nahi karta:

- `lam = 0` par har jawab sahi hai.
- Penalty ke saath bekaar weights `0.0031` jaise chhote numbers ban kar aate hain. Lagbhag koi weight theek 0 nahi.
- Hazaaron steps ke baad achha program `step = 0.1` aur `step = 0.01` par same weights deta hai. Ye bahut alag deta hai, aur chhote step par lagbhag kuch nahi seekhta.

**`train_two_penalties(X, y, lam, mix, step, steps)` theek karo.** `X` ka shape `(n, d)`, `y` ka `(n,)`. Theek `steps` baar ke baad ke **weights return karo**, shape `(d,)`. Inputs mat badalna.
