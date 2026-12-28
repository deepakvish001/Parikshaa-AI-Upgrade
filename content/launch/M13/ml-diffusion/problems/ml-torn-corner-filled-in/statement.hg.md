Ek purani photo ka ek kona phat gaya hai. Diffusion model sirf poori photos par train hua tha, aur ab use ye khaali jagah aise bharni hai ki wo bache hue hisse se mel khaaye. Studio ek saath `B` koshishen karta hai.

**Din.** Din $t$ par, 1 se `T` tak, photo mein noise $z$ judta hai: $x_t = \sqrt{1 - \beta_t}\, x_{t-1} + \sqrt{\beta_t}\, z$. $\alpha_t = 1 - \beta_t$ aur $\bar\alpha_t = \alpha_1 \cdots \alpha_t$, $\bar\alpha_0 = 1$ ho, to saaf photo $c$ din $t$ par $\sqrt{\bar\alpha_t}\, c + \sqrt{1 - \bar\alpha_t}\, z$ jaisi hoti hai. Din 0 saaf photo hai. Har $z$ normal noise ki ek nayi row hai.

**Moves.** Koshishen din `T` par `noise[0]` se shuru hoti hain. Har move, neeche ya upar, `noise` ka agla block apne $z$ ki tarah leta hai.

- **Neeche**, din $t$ se $t - 1$ par. **Phate hue** pixels ko, jahan $e$ = `guess(x, t)` poori picture ke liye poocha gaya hai, ye milta hai:

$$\frac{1}{\sqrt{\alpha_t}}\left(x - \frac{\beta_t}{\sqrt{1 - \bar\alpha_t}}\, e\right) + \sqrt{\beta_t \cdot \frac{1 - \bar\alpha_{t-1}}{1 - \bar\alpha_t}}\, z$$

  **Known** pixels ko wo milta hai jaisi purani photo khud, noise $z$ ke saath, us din dikhti hai jis din move pahunchta hai.
- **Upar**, din $m$ se $m + J$ par, **ek hi** move aur ek hi $z$ mein, sab pixels ke liye, known aur phate hue. Nayi picture $p \cdot x + q \cdot z$ hai, $p, q > 0$, aur uska law bilkul wahi hona chahiye jo ek ke baad ek `J` din noise jodne ka hota hai. $p$ aur $q$ dhoondhna aapka kaam hai.

**Timetable.** Ek hi baar chalne se kona mel nahi khaata, isliye raasta tukdon mein dobara chala jaata hai. Jab bhi neeche wala move aise din $m$ par pahunche jo `J` ka multiple ho, $m \ge J$ aur $m + J \le T$ ho, aur din $m$ se ab tak `R - 1` se kam upar wale moves shuru hue hon, to agla move $m$ se upar hai. Warna agla move neeche hai. Raasta din 0 par khatam hota hai.

**`fill_corner(photo, known, beta, J, R, guess, noise)` likho.** `photo` ka shape `(D,)` hai; phate hue pixels par uski values ka koi matlab nahi. `known` boolean array `(D,)` hai, `beta` ka shape `(T,)` hai aur din 1 se shuru hota hai, aur `noise` ka shape `(M, B, D)` hai: ek block shuruaat ka aur ek har move ka, theek utne jitne chahiye. `guess(x, t)` ek `(B, D)` array aur ek din leta hai aur `(B, D)` array return karta hai. Din 0 ki `B` pictures, shape `(B, D)`, aur `guess` kitni baar poocha gaya, ye return karo. Inputs ko mat badalna.
