Trained model kharab photo ko dekh kar uske noise ka andaaza laga sakta hai. Photo theek karne ke liye hum ek ek din peeche jaate hain, day `T` se day 1 tak. Har din hum model se poochte hain, chhota kadam lete hain aur photo ko thoda hilaate hain, taaki saare kadam ek hi pheeke average par na pahunchein.

Day $t$ par gaya hua strength ka hissa $\beta_t$ hai. Day $t$ ke baad bacha share $s_t = (1 - \beta_1)(1 - \beta_2) \cdots (1 - \beta_t)$ hai, aur $s_0 = 1$.

Day $t$ par, us din ki photos $x$ ke saath:

1. Model noise ka andaaza lagata hai: $e = \text{guess}(x, t)$.
2. **Clean guess** wo photo hai jo us noise ke bina hoti:

$$g = \frac{x - \sqrt{1 - s_t} \cdot e}{\sqrt{s_t}}$$

3. Saaf photo mein sirf -1 se 1 tak ke numbers hote hain. $g$ ka har number jo -1 se neeche hai -1 ban jaata hai, aur jo 1 se upar hai 1 ban jaata hai. Is result ko $\hat{g}$ kaho.
4. Day $t - 1$ ki photo ka beech clipped clean guess aur khud photo ka mix hai:

$$m = \frac{\sqrt{s_{t-1}} \cdot \beta_t}{1 - s_t} \cdot \hat{g} + \frac{\sqrt{1 - \beta_t} \cdot (1 - s_{t-1})}{1 - s_t} \cdot x$$

5. Day $t - 1$ ki photo $m + \sqrt{\beta_t} \cdot z_t$ hai, jahan $z_t$ day $t$ ka diya hua naya noise hai. **Day 1 par koi noise nahi judta.**

Model chhota sa hai aur starter mein taiyaar hai: `guess_noise(x, day, T, A, c)` return karta hai `x @ A + day / T * c`.

**`walk_back(x, A, c, betas, noise)` likho.** `x` ki shape `(N, D)` hai: day `T` par `D` numbers wali `N` photos. `A` ki shape `(D, D)`, `c` ki `(D,)` aur `betas` ki `(T,)` hai, `betas[0]` day 1 ke liye. `noise` ki shape `(T, N, D)` hai, aur `noise[t - 1]` day `t` ka hai; `noise[0]` diya hai par use nahi karna. Do arrays return karo: day 1 ke kadam ke baad ki photos, shape `(N, D)`, aur `wildest`, shape `(T,)`, jahan `wildest[t - 1]` day `t` ke clean guess mein poore batch ki sabse badi absolute value hai, clipping se **pehle**. Inputs ko mat badalna.
