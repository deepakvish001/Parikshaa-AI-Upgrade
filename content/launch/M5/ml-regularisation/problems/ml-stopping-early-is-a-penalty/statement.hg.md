Ek bakery ek chhota model train karti hai jo guess karta hai ki kitne cake bikenge. Training jitni lambi, model purane dinon ka noise utna hi copy karta hai, isliye baker use jaldi rok deti hai. Uski dost kehti hai: "Jaldi mat roko, penalty lagao." Asal mein dono milta julta kaam karte hain, aur tumhe unka exchange rate nikalna hai.

**Training.** Saare weights 0 se shuru karo. Ek step $w$ ko error ki slope ke ulta le jaata hai, step size $s$ = `step` ke saath:

$$w_{\text{new}} = w - \frac{s}{n} X^\top (Xw - y)$$

Yahan $n$ $X$ ki rows ki ginti hai, har purane din ki ek row, aur $y$ mein bike hue cakes hain. Abhi koi penalty nahi hai. Training `steps` steps ke baad ruk jaati hai, aur `steps` 1,000,000,000 tak ho sakta hai.

**Directions.** Data ki direction wo vector $v$ hai jiski length 1 hai aur $\frac{1}{n} X^\top X v = \mu v$. Number $\mu \ge 0$ uski **strength** hai. Ek doosre se right angle par $d$ directions hoti hain, aur har weight vector unke along hisson ka sum hai. Sirf wo directions ginti mein aati hain jinki strength sabse badi strength ke `0.000000001` guna se upar hai. Baaki sab ki strength 0 maani jaati hai: training unke along kabhi nahi hilti.

**Exchange rate.** Price $\lambda$ wali ridge wo $w$ dhoondhti hai jo ise sabse chhota kare:

$$\frac{1}{2n} \|y - Xw\|^2 + \frac{\lambda}{2} \|w\|^2$$

Ginti mein aane wali har direction ke liye wo price $\lambda \ge 0$ nikalo jisse ridge **is direction ke along wahi hissa** de jo ruki hui training deti hai. Har direction ki apni price hoti hai. Wo sirf strength, step size aur steps ki ginti se tay hoti hai, `y` kuch bhi ho.

**`stop_early(X, y, step, steps)` likho.** `X` ki shape `(n, d)` hai aur `y` ki shape `(n,)`. Theek `steps` steps ke baad ke weights return karo, shape `(d,)`, aur ginti mein aane wali directions ki prices ka array, **sabse strong** direction se sabse weak tak. Jis direction ki strength do baar aati hai wo do baar likhi jaati hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
