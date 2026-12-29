Scale, rotation aur shift dhundho jo weighted 3D points ke ek set ko doosre par sabse achha map karein (weighted Umeyama).

**`match_maps(a, b, w)` likho.** `a`, `b` `(n, 3)`, har row ek pathar; `w` `(n,)`, $w_i > 0$. Scale $s \ge 0$, rotation $R$ aur shift $t$ dhundho jo ye minimise karein:

$$E = \sum_i w_i \, \| s\, R\, a_i + t - b_i \|^2$$

$R$ $3 \times 3$ hai jisme $R^\top R = I$ aur determinant $+1$: **mirror image allowed nahi**, chahe wo behtar fit ho. $a_i$, $b_i$, $t$ columns hain.

Best choice par **`s`, `R`, `t` aur misfit** $\sqrt{E / \sum_i w_i}$ return karo.

Pehle ya doosre map par saare pathar ek hi jagah hon to koi turn behtar nahi: $s = 0$, $R = I$ aur best $t$ do. Tests ke baaki har case mein best jawab ek hi hai. Inputs ko mat badalna.
