`spoil_batch(photos, noise, days, share)` theek karo, jo har saaf photo mein diffusion noise jodkar use seedha uske din par le jaata hai. Ye toota hua hai:

- zyaadatar batches shape error par ruk jaate hain;
- jab batch mein utni photos hon jitne photo mein columns, to chalta hai, par photos mein kamzor aur tez noise ki vertical stripes aati hain;
- ek photo ho tab bhi noise kam hai.

Saaf photo $x_0$ aur noise $\epsilon$ ka sahi formula hai

$$x_t = \sqrt{\bar\alpha_t} \cdot x_0 + \sqrt{1 - \bar\alpha_t} \cdot \epsilon$$

$\bar\alpha_t$ din `t` ke baad bacha photo ka share hai: `share[0]` din 1, `share[1]` din 2 ka, aur aage. **Har photo ka apna din hai.**

`photos` aur `noise` float arrays `(N, C, H, W)` hain; `days` integer array `(N,)`, values 1 se `T`; `share` float array `(T,)` hai.

**Spoiled batch `(N, C, H, W)` return karo.** Inputs ko mat badalna.
