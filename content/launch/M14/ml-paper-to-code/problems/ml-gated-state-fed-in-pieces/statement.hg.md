Neeche diye block ko uske text se dobara banao, aise ki wo ek sequence ko tukdon mein bhi padh sake.

### Setup

Input rows $X_t$ ki ek sequence hai, har row mein $D$ numbers, $t = 1, 2, \dots$. Andar block $E$ channels ke saath kaam karta hai, aur har channel ke paas $N$ numbers ki memory hai. Saare weights diye hue hain. Row guna matrix ko $X_t W$ likha hai.

Do functions akele numbers par lagte hain: $\text{silu}(x) = x / (1 + \exp(-x))$ aur $\text{softplus}(x) = \log(1 + \exp(x))$, natural log ke saath.

### Method

**Do branches.** Row $X_t W_{in}$ mein $2E$ numbers hain. Pehle $E$ main branch $a_t$ hain, aakhri $E$ gate branch $g_t$.

**Thoda peeche dekhna.** Har channel $e$ apni hi aakhri $K$ values ke saath milta hai, kisi aur channel ke saath nahi:

$$x_{t,e} = \text{silu}(f_e + \sum_{j=1}^{K} F_{e,j} \cdot a_{t-K+j,e})$$

Aakhri weight, $j = K$, abhi ki value se milta hai. Sequence ki shuruaat se pehle ki values 0 hain.

**Input chunta hai.** Row $x_t W_x$ mein $Q + 2N$ numbers hain: pehle $q_t$ ($Q$ numbers), phir $B_t$ ($N$), phir $C_t$ ($N$). Har channel ka step size hai

$$\Delta_t = \text{softplus}(q_t W_\Delta + w)$$

Lamba step memory ko zyada bhoolne aur zyada likhne deta hai; chhota step input ko chhod dene deta hai.

**Memory.** Decay rates $A_{e,n} = -\exp(G_{e,n})$ hain, hamesha negative. Decay ke liye hum $\Delta_{t,e}$ lambai ke step par exact zero-order hold lete hain; input ke liye simplified form, yaani step guna $B$, exact wala nahi:

$$\bar{A}_{t,e,n} = \exp(\Delta_{t,e} \cdot A_{e,n})$$

$$\bar{B}_{t,e,n} = \Delta_{t,e} \cdot B_{t,n}$$

$$h_{t,e,n} = \bar{A}_{t,e,n} \cdot h_{t-1,e,n} + \bar{B}_{t,e,n} \cdot x_{t,e}$$

$$y_{t,e} = \sum_{n=1}^{N} C_{t,n} \cdot h_{t,e,n} + s_e \cdot x_{t,e}$$

Memory $h_0 = 0$ se shuru hoti hai. Aakhri term memory ke bagal se seedha raasta hai.

**Gate aur output.** Output row $O_t = (y_t \odot \text{silu}(g_t)) W_{out}$ hai, jahan $\odot$ entry by entry multiply karta hai.

**Tukde.** Sequence di hui lambaiyon ke tukdon mein aati hai, kuch sirf ek row ke. Outputs wahi hone chahiye jo poori sequence ek saath aane par hote, isliye block ko jo aage chahiye wo ek tukde se agle ko diya jaata hai.

### What is reported

Har tukde ke baad: is tukde ki rows aur channels par $\Delta_{t,e}$ ka mean; memory ka size, yaani tukde ki aakhri row $t$ par saare $h_{t,e,n}$ ke squares ke sum ka root; aur usi row ka output $O_t$.

### Your task

**Teen functions likho:**

- `look_back(a, tail, F, f)` `a` ki rows ke liye $x$ aur nayi tail return karta hai. `tail` mein main branch ki wo $K - 1$ rows hain jo `a` se theek pehle thin, sabse purani pehle ($K = 1$ ho to usme koi row nahi).
- `scan(x, h, p)` purane `h` (shape `(E, N)`) se shuru karke `x` ki rows par memory chalata hai; wo $y$, naya `h` aur saare $\Delta$ return karta hai.
- `block(X, state, p)` dono lagata hai; `state` jodi `(tail, h)` hai. Wo outputs, nayi state aur saare $\Delta$ return karta hai.

`p` ek dictionary hai jisme weights `Win`, `F`, `f`, `Wx`, `Wd`, `w`, `G`, `s` aur `Wout` hain. Functions ke aas paas ka program cases padhta hai, zeros ki state se shuru karta hai aur report print karta hai.
