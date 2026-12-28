Ek sound engineer bahut saare knobs wala mixer set karti hai. Wo do knobs kabhi saath nahi ghumati: baaki ko rehne deti hai, ek knob ko uski sabse achhi jagah par rakhti hai, phir agle par jaati hai. Yahi kaam us model ke weights ke saath karo jo har weight ke size ka daam deta hai:

$$C(w) = \frac{1}{2n} \|y - Xw\|^2 + \lambda \sum_{j=1}^{d} |w_j|$$

Yahan $w$ mein $d$ weights hain, $X$ ke har column ka ek, aur $y$ mein wo $n$ values hain jinhe samjhana hai, $X$ ki har row ki ek. Daam $\lambda$ yaani `lam`, aur $\|v\|^2$ matlab $v$ ke squares ka sum. $X$ ke columns kaise bhi overlap kar sakte hain, isliye ek weight hilane se doosron ki sabse achhi jagah badal jaati hai.

Ek **sweep** weights par $1, 2, \dots, d$ ke kram mein chalta hai. Har weight ko us value par rakho jo $C(w)$ ko sabse chhota kare, jabki baaki sab waise rahen jaise wo **abhi** hain, yaani isi sweep mein ho chuke badlaav ke saath. Agar $X$ ka koi column poora zero hai, to uska weight 0 ho jaata hai.

**`tune_weights(X, y, lam, start, sweeps)` likho.** `X` ki shape `(n, d)` hai, `y` ki shape `(n,)`, aur shape `(d,)` wale `start` mein shuruaati weights hain. Theek `sweeps` sweeps karo, beech mein mat ruko. Aakhri weights, shape `(d,)`, aur shape `(sweeps,)` ka ek array return karo jismein har sweep ke baad ki cost $C(w)$ ho. Inputs ko mat badalna.

Kul 200,000 tak chhote updates ho sakte hain, har ek 1,000 rows par, isliye har update sasta hona chahiye: arrays lo, rows par Python loop nahi.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
