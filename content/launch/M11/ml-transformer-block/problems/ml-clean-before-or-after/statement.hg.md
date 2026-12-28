Transformer ke ek block mein do kadam hote hain, aur har kadam apna result apne input mein wapas jodta hai. Kadmon ke beech **layer norm** numbers ki safai karta hai. Yahi teen hisse do kram mein lag sakte hain, aur dono se alag model bante hain.

Table $x$ mein har row ek shabd hai, shape `(T, d)`. Kadam ye hain:

- **mix**: $\text{mix}(x) = M x$. Result ki row $i$ saare shabdon ka jod hai, $M$ ki row $i$ ke weights ke saath. Ye attention ki jagah khada hai.
- **think**: $\text{think}(x) = \max(0,\ x W_1)\, W_2$, har shabd par akele.

Layer norm number $k$ (1 ya 2) **har row par akele** chalta hai. `d` numbers ki row $v$ ka mean $\mu$ ho to

$$N_k(v) = g_k \odot \frac{v - \mu}{\sqrt{\sigma^2 + \varepsilon}} + s_k \qquad \sigma^2 = \frac{1}{d} \sum_i (v_i - \mu)^2$$

$\varepsilon$ root ke **andar** hai, aur jod ko `d` se divide karte hain, `d - 1` se nahi. Gain $g_k$ aur shift $s_k$ `d` numbers ki lists hain, aur $\odot$ number dar number guna karta hai.

**After** (post-norm): jod ki safai karo.

$$x \leftarrow N_1(x + \text{mix}(x)) \qquad x \leftarrow N_2(x + \text{think}(x))$$

**Before** (pre-norm): sirf uski safai karo jo kadam ke andar jaata hai.

$$x \leftarrow x + \text{mix}(N_1(x)) \qquad x \leftarrow x + \text{think}(N_2(x))$$

**`two_orders(x, M, W1, W2, gain, shift, eps, times)` likho.** Arrays float64 hain: `x` `(T, d)`, `M` `(T, T)`, `W1` `(d, h)`, `W2` `(h, d)`, `gain` aur `shift` `(2, d)`, jinki row 0 $N_1$ ki hai aur row 1 $N_2$ ki. `x` se shuru karke use usi block se `times` baar *after* kram mein guzaaro; phir dobara `x` se shuru karke yahi *before* kram mein karo. Dono aakhri tables isi kram mein return karo, har ek ka shape `(T, d)`. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
