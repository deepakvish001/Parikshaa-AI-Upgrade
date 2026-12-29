Ek hi transformer block ko do orders me chalao: **post-norm** (jodne ke baad safai) aur **pre-norm** (step se pehle safai).

Table $x$ me har row ek word hai, shape `(T, d)`. Steps ye hain:

- **mix**: $\text{mix}(x) = M x$. Result ki row $i$, $M$ ki row $i$ ke weights se saare words ka sum hai. Ye attention ki jagah hai.
- **think**: $\text{think}(x) = \max(0,\ x W_1)\, W_2$, har word par alag.

Layer norm number $k$ (1 ya 2) **har row par alag** chalta hai. Mean $\mu$ wali `d` numbers ki row $v$ ke liye,

$$N_k(v) = g_k \odot \frac{v - \mu}{\sqrt{\sigma^2 + \varepsilon}} + s_k \qquad \sigma^2 = \frac{1}{d} \sum_i (v_i - \mu)^2$$

$\varepsilon$ root ke **andar** hai, aur sum `d` se bhaag hota hai, `d - 1` se nahi. Gain $g_k$ aur shift $s_k$ `d` numbers ki lists hain, aur $\odot$ number se number guna karta hai.

**After** (post-norm): sum ko saaf karo.

$$x \leftarrow N_1(x + \text{mix}(x)) \qquad x \leftarrow N_2(x + \text{think}(x))$$

**Before** (pre-norm): sirf step me jaane wale ko saaf karo.

$$x \leftarrow x + \text{mix}(N_1(x)) \qquad x \leftarrow x + \text{think}(N_2(x))$$

**`two_orders(x, M, W1, W2, gain, shift, eps, times)` likho.** Arrays float64 hain: `x` `(T, d)`, `M` `(T, T)`, `W1` `(d, h)`, `W2` `(h, d)`, `gain` aur `shift` `(2, d)`, jinki row 0 $N_1$ ki aur row 1 $N_2$ ki hai. `x` se shuru karke usi block me *after* order me `times` baar bhejo; phir `x` se dobara shuru karke *before* order me yahi karo. **Do final tables isi order me return karo**, har ek `(T, d)`. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
