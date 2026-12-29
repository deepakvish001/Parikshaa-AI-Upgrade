Kho gayi linear SVM ko uski training rows aur har row ke **multiplier** se dobara banao, aur batao har row kis kind ki hai.

Din $i$ ek row $x_i$ hai, label $y_i$ (`1` baarish, `-1` sookha), multiplier $\alpha_i$ aur limit $C_i$, $0 \le \alpha_i \le C_i$. Score $f(x) = w \cdot x + b$ hai, jahan

$$w = \sum_{i=1}^{n} \alpha_i\, y_i\, x_i$$

Sahi $b$ ke saath har din apni condition maanta hai:

- **idle**, $\alpha_i = 0$: tab $y_i f(x_i) \ge 1$
- **free**, $0 < \alpha_i < C_i$: tab $y_i f(x_i) = 1$
- **full**, $\alpha_i = C_i$: tab $y_i f(x_i) \le 1$

$b$ aise nikaalo. Free din hon to har ek $b$ ki ek value deta hai; unka **mean** lo (numbers rounded hain, isliye thoda farak hota hai). Koi free din na ho to idle aur full din $b$ ka poora interval chhodte hain; uska **beech** lo.

Phir har din ko kind do: `0` idle, `1` free, `2` full aur $y_i f(x_i) > 0$ (sahi taraf), `3` full aur $y_i f(x_i) \le 0$ (galat taraf).

**`rebuild_line(X, y, alpha, cap)` likho.** `X` ka shape `(n, d)` hai; `y`, `alpha` ($\alpha_i$) aur `cap` ($C_i$) ka `(n,)`. **`w`, `b` aur kinds ka integer array return karo.** $10^{-7}$ se chhota multiplier 0 mana jaata hai, aur $C_i - 10^{-7}$ se bada $C_i$. Inputs mat badalna.
