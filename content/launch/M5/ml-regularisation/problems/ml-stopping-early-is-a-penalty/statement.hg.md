`steps` steps tak gradient descent chalao, aur data ki har direction ke liye wo ridge price nikaalo jo wahi result de.

**Training.** Saare weights 0 se shuru. Ek step, step size $s$ = `step` ke saath:

$$w_{\text{new}} = w - \frac{s}{n} X^\top (Xw - y)$$

$n$ `X` ki rows ki ginti hai. Koi penalty nahi. `steps` 1,000,000,000 tak ho sakta hai.

**Directions.** Data ki direction length 1 ka vector $v$ hai jisme $\frac{1}{n} X^\top X v = \mu v$; $\mu \ge 0$ uski **strength** hai. $d$ directions ek doosre se right angle par hain, aur har weight vector unke hisson ka jod hai. Sirf wo directions gini jaati hain jinki strength sabse badi strength ke `0.000000001` guna se upar ho. Baaki ki strength 0 maani jaati hai: training un par kabhi nahi hilti.

**Exchange rate.** Price $\lambda$ wala ridge wo $w$ dhoondhta hai jo ye sabse chhota kare:

$$\frac{1}{2n} \|y - Xw\|^2 + \frac{\lambda}{2} \|w\|^2$$

Har ginne wali direction ke liye wo price $\lambda \ge 0$ nikaalo jisse ridge **is direction par wahi hissa** de jo ruki hui training deti hai. Ye sirf strength, step size aur steps ki ginti par nirbhar hai, `y` par nahi.

**`stop_early(X, y, step, steps)` likho.** `X` ka shape `(n, d)`, `y` ka `(n,)`. Theek `steps` steps ke baad ke **weights**, shape `(d,)`, **aur** ginne wali directions ke **prices ka array**, **sabse taakatwar** se kamzor tak, **return karo**. Do baar aane wali strength do baar likhi jaati hai. Inputs mat badalna.
