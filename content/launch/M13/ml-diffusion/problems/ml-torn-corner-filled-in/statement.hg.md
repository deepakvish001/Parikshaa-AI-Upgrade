Purani photo ka ek kona phat gaya hai. Sirf poori photos par train hua diffusion model use bharega. Hum ek saath `B` koshishen karte hain.

**Din.** Din 0 saaf photo hai. 1 se `T` tak har din $t$ naya normal noise $z$ jodta hai: $x_t = \sqrt{1 - \beta_t}\, x_{t-1} + \sqrt{\beta_t}\, z$. $\alpha_t = 1 - \beta_t$, $\bar\alpha_t = \alpha_1 \cdots \alpha_t$ aur $\bar\alpha_0 = 1$ ke saath, saaf photo $c$ din $t$ par $\sqrt{\bar\alpha_t}\, c + \sqrt{1 - \bar\alpha_t}\, z$ jaisi dikhti hai.

**Moves.** Koshishen $x$ din `T` par `noise[0]` se shuru hoti hain. Har move, neeche ya upar, `noise` ka agla block $z$ ki tarah leta hai.

- **Neeche**, din $t$ se $t - 1$ par. Model ke noise guess $e$ = `guess(x, t)` se **phate hue** pixels ye bante hain:

$$\frac{1}{\sqrt{\alpha_t}}\left(x - \frac{\beta_t}{\sqrt{1 - \bar\alpha_t}}\, e\right) + \sqrt{\beta_t \cdot \frac{1 - \bar\alpha_{t-1}}{1 - \bar\alpha_t}}\, z$$

  **Known** pixels purani photo bante hain, jaisi wo is $z$ ke saath us din dikhti hai jis din move pahunchta hai.
- **Upar**, din $m$ se $m + J$ par, **ek hi** move mein. Sab pixels $p \cdot x + q \cdot z$ bante hain, $p, q > 0$, aur iska law wahi hona chahiye jo ek ek karke `J` din noise jodne ka hai. $p$ aur $q$ nikaalo.

**Timetable.** Din $m$ par neeche aane ke baad agla move upar hai agar $m$ `J` ka positive multiple ho, $m + J \le T$ ho, aur din $m$ se ab tak `R - 1` se kam upar wale moves shuru hue hon. Baaki har haal mein wo neeche hai. Raasta din 0 par khatam hota hai.

**`fill_corner(photo, known, beta, J, R, guess, noise)` likho.** `photo` ka shape `(D,)` hai; uske phate hue pixels ignore karo. `known` boolean hai, shape `(D,)`. `beta` ka shape `(T,)` hai, din 1 pehle. `noise` ka shape `(M, B, D)` hai: ek block shuruaat ka aur ek har move ka. `guess` poora `(B, D)` array $x$ aur ek din leta hai, aur `(B, D)` array return karta hai. Din 0 ki koshishen, shape `(B, D)`, aur `guess` kitni baar poocha gaya, ye return karo. Inputs ko mat badalna.
