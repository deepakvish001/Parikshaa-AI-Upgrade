Ek mausam daftar ne aisa rule train kiya jo baarish wale din (`1`) aur sookhe din (`-1`) alag karta hai. Rule ki file kho gayi. Bachi hai dinon ki table aur har din ke liye training ka ek number: uska **multiplier**.

Din $i$ ek row $x_i$ hai, label $y_i$, multiplier $\alpha_i$ aur uski apni limit $C_i$, jahan $0 \le \alpha_i \le C_i$. Rule din ko score $f(x) = w \cdot x + b$ deta hai, aur weights hain

$$w = \sum_{i=1}^{n} \alpha_i\, y_i\, x_i$$

Training poori ho chuki thi, isliye sahi $b$ ke saath har din apni kism ki shart maanta hai:

- **idle**, $\alpha_i = 0$: tab $y_i f(x_i) \ge 1$
- **free**, $0 < \alpha_i < C_i$: tab $y_i f(x_i) = 1$
- **full**, $\alpha_i = C_i$: tab $y_i f(x_i) \le 1$

$b$ aise nikalo. Agar free din hain, to unmein se har ek $b$ ki ek value deta hai; in values ka **mean** lo (ye thodi alag hoti hain, kyunki file mein round kiye hue numbers hain). Agar koi din free nahi, to idle aur full din milkar possible $b$ ka ek poora interval chhodte hain; uska **beech** lo.

Phir har din ko ek kind do: `0` idle, `1` free, `2` full jahan $y_i f(x_i) > 0$ (sahi taraf), `3` full jahan $y_i f(x_i) \le 0$ (galat taraf).

**`rebuild_line(X, y, alpha, cap)` likho.** `X` ka shape `(n, d)` hai; `y`, `alpha` (saare $\alpha_i$) aur `cap` (saare $C_i$) ka `(n,)`. `w`, `b` aur kinds ki integer array return karo. $10^{-7}$ se kam multiplier 0 gina jaata hai, aur $C_i - 10^{-7}$ se zyada wala $C_i$. Inputs ko mat badalna.
