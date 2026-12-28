Neeche is problem ke liye likha gaya ek method section hai. **Usse training ka ek step banao**: loss aur encoder ke liye uske gradients.

### Setup

Ek batch mein $B$ images hain, har ek $H \times W$ pixels ki aur $C$ channels wali. Image ko side $p$ ke square patches mein kaata jaata hai; $p$ dono $H$ aur $W$ ko divide karta hai. $N = HW / p^2$ patches ke number row by row hain, upar baayein se. Patch $i$ ka vector $x_i$ uske pixels row by row likhta hai, aur har pixel ke $C$ channels ek ke baad ek. Isliye $x_i$ mein $D = p^2 C$ numbers hain.

### Method

**Chhupana.** Har patch ka ek noise number hai. Chhupane ka hissa $h$ percent ho to image $K = \max(1, \lfloor N (100 - h) / 100 \rfloor)$ patches rakhti hai, sabse kam noise wale. Noise barabar ho to chhota patch number pehle aata hai. Baaki patches chhup jaate hain.

**Encoder ka output.** Encoder ne rakhe hue patches ko badhte noise ke kram mein dekha. Uske output $Z$ (shape $K \times d$) ki row $r$ us patch ki hai jiska noise $r$-th sabse chhota hai.

**Decoder.** $F$ banao jismein patch ke kram mein $N$ rows hain: rakhe patch ko $Z$ ki apni row milti hai, har chhupe patch ko wahi ek seekhi hui row $e$. Position table $P$, mixing table $S$ aur output matrix $A$ ke saath andaaza hai

$$\hat{y} = S (F + P) A$$

**Target.** Har patch khud se normalise hota hai. Mean $\mu_i$ aur variance $v_i$ patch $x_i$ ke $D$ numbers par lete hain, aur variance mein $D - 1$ se bhaag dete hain:

$$y_i = \frac{x_i - \mu_i}{\sqrt{v_i + 10^{-6}}}$$

**Loss.** $L$ poore batch ke saare chhupe patches ke saare $D$ numbers par $(\hat{y} - y)^2$ ka mean hai. Rakhe hue patches nahi ginte. Kuch bhi chhupa na ho to $L = 0$ aur saare gradients 0 hain.

### Kya report hota hai

Har image ke chhupe patches, phir $L$, $\partial L / \partial Z$ aur $\partial L / \partial e$. Row $e$ poore batch ke liye ek hi hai.

**Teen functions likho:**

- `patchify(images, p)`: shape `(B, H, W, C)` se `(B, N, D)`.
- `hide(noise, percent)`: `noise` ki shape `(B, N)` hai. Return karo `kept`, shape `(B, K)`, rakhe patches ke number badhte noise ke kram mein, aur `mask`, shape `(B, N)`, chhupe ke liye 1 aur rakhe ke liye 0.
- `mae_step(images, p, noise, percent, Z, e, P, S, A)`: `mask`, loss, `Z` ka gradient shape `(B, K, d)` aur `e` ka gradient shape `(d,)` return karo. Yahan `P` `(N, d)`, `S` `(N, N)` aur `A` `(d, D)` hai.

Inputs ko mat badalna. Functions ke aas paas ka program cases padhta hai aur result print karta hai.
