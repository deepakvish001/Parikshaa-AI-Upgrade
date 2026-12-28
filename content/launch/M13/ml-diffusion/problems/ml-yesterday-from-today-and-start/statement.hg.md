Syaahi ki ek boond paani mein failti hai. Hume pata hai ki ek kan shuru mein kahan tha aur aaj kahan hai. Wo **kal** kahan tha? Bilkul sahi koi nahi bata sakta, par jawab ek bell curve hai, aur photo theek karne wala model uske beech ko pakadna seekhta hai.

Saaf photo $x_0$ hai. Day $t$ par (1 se `T` tak) har number thoda kamzor hota hai aur use naya noise milta hai:

$$x_t = \sqrt{1 - \beta_t} \cdot x_{t-1} + \sqrt{\beta_t} \cdot \epsilon_t$$

$\beta_t$ day $t$ par gaya hua strength ka hissa hai, aur $\epsilon_t$ mean 0 aur variance 1 wali bell curve ka noise hai, har number aur har day ke liye naya.

Ab $x_0$ aur $x_t$ pata hain, beech ke din nahi. Tab $x_{t-1}$ ka har number apni ek bell curve par chalta hai. **Uska mean aur variance nikaalo.** Ek photo ke saare numbers ka variance ek hi hai.

Day 1 par kal *hi* shuruaat hai: mean $x_0$ hai aur variance theek 0. Uska logarithm minus infinity hota, isliye **safe log variance** ka ek rule hai, natural logarithm ke saath:

- day 2 aur uske baad ye variance ka log hai;
- day 1 par ye wahi value hai jo unhi betas ke day 2 ki hai;
- agar `T` 1 hai, to ye $\log \beta_1$ hai.

**`yesterday(today, start, days, betas)` likho.** `today` ($x_t$) aur `start` ($x_0$) shape `(N, D)` ke float arrays hain, har row mein ek photo. `days` shape `(N,)` ka integer array hai: har photo ka apna day hai, 1 se `T` tak. `betas` ki shape `(T,)` hai, aur `betas[0]` day 1 ka hai. Means shape `(N, D)` mein, variances shape `(N,)` mein aur safe log variances shape `(N,)` mein return karo.

Beta $10^{-12}$ jitna chhota ho sakta hai, aur jawab wahan bhi sahi hone chahiye.
