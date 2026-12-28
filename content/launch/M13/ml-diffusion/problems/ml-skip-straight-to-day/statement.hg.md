Ek studio purani photos theek karne wala model train karta hai. Har saaf photo $x_0$ ko kisi day `t` tak kharab karna hai. Koi din ba din nahi chalta: usi shape ke noise $\epsilon$ ke saath ek formula seedha day `t` par pahuncha deta hai.

$$x_t = \sqrt{\bar\alpha_t} \cdot x_0 + \sqrt{1 - \bar\alpha_t} \cdot \epsilon$$

Yahan $\bar\alpha_t$ photo ki taakat ka wo share hai jo day `t` ke baad bacha hai. Ye diya gaya hai: `share[0]` day 1 ka hai, `share[1]` day 2 ka, aur aage bhi aise hi. **Batch ki har photo ka apna din hai.**

Starter ka program toota hua hai. Studio ne ye dekha:

- zyada tar batches par wo shapes ke error ke saath ruk jaata hai;
- jab batch mein utni hi photos hon jitne ek photo mein columns hain, to wo chalta hai, par photos mein kam aur zyada noise ki khadi dhaariyan aati hain;
- batch mein ek hi photo ho tab bhi noise jitna hona chahiye usse kam hai.

**`spoil_batch(photos, noise, days, share)` ko theek karo.** `photos` aur `noise` shape `(N, C, H, W)` ke float arrays hain: photos, colour channels, rows, columns. `days` shape `(N,)` ka integer array hai jisme values 1 se `T` tak hain, aur `share` shape `(T,)` ka float array. Shape `(N, C, H, W)` ka kharab kiya hua batch return karo. Inputs ko mat badalna.
