**Bug dhoondho.** Ek cricket coach batter ke runs ka guess practice ke bahut saare numbers se lagata hai. Inmein se zyadatar bekaar hain, aur kuch lagbhag ek hi baat kehte hain. Isliye model do penalties deta hai: ek har weight ke size par, jo bekaar weights ko theek 0 par le jaani chahiye, aur ek squares par, jo milte julte weights ko saath rakhti hai.

$$C(w) = \frac{1}{2n} \|y - Xw\|^2 + a \sum_{j=1}^{d} |w_j| + \frac{b}{2} \sum_{j=1}^{d} w_j^2, \qquad a = \lambda m, \quad b = \lambda (1 - m)$$

Yahan $X$ mein har match ki ek row aur har practice number ka ek column hai, $y$ mein runs hain aur $w$ mein $d$ weights. $n$ rows ki ginti hai, $\lambda$ `lam` hai, aur $m$ `mix` hai, 0 se 1 tak. Training saare weights 0 se shuru hoti hai aur ye kaam `steps` baar karti hai, step size $s$ = `step` ke saath:

1. $C$ ka sirf pehla hissa dekho, yaani error. $w$ se uski slope ke ulta chalo, $s$ guna slope jitna. Jahan pahunche use $v$ kaho.
2. Naya $w$ wo point $u$ hai jo $\frac{1}{2s} \|u - v\|^2 + a \sum_j |u_j| + \frac{b}{2} \sum_j u_j^2$ ko sabse chhota kare: $v$ ke paas, par kam penalty wala.

Coach ka program aisa nahi karta. Use ye dikhta hai:

- `lam = 0` par har jawab sahi hai.
- Penalty ke saath bekaar weights `0.0031` jaise chhote numbers bankar aate hain. Theek 0 lagbhag koi nahi hota.
- Hazaaron steps ke baad ek achha program `step = 0.1` aur `step = 0.01` par ek jaise weights deta hai. Iska program bahut alag weights deta hai, aur chhote step par lagbhag kuch nahi seekhta.

**`train_two_penalties(X, y, lam, mix, step, steps)` theek karo.** `X` ki shape `(n, d)` hai aur `y` ki shape `(n,)`. Theek `steps` baar ke baad ke weights return karo, shape `(d,)`. Inputs ko mat badalna.

Starter mein toota hua function hai. Use theek karo ya naya likho. Uske aas paas ka program cases padhta hai aur result print karta hai, usmein koi galti nahi hai.
