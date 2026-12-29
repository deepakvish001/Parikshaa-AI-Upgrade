Thode tagged aur bahut untagged nariyal weights se EM se do-class Gaussian model fit karo.

**`fit_two_kinds(weight, tag, rounds, floor)` likho.** `tag` mein 0, 1, ya -1 (koi tag nahi). Nariyal share $q$ se kind 1, warna kind 0; kind $c$ ke weights Gaussian hain, mean $m_c$, variance $v_c$:

$$f_c(x) = \frac{1}{\sqrt{2 \pi v_c}} \exp\left(-\frac{(x - m_c)^2}{2 v_c}\right)$$

**Start**, sirf tagged se: $q$ kind 1 ka hissa; $m_c$, $v_c$ tagged kind $c$ ka mean aur variance (unki ginti se divide).

**Ek round** (`rounds` baar):

1. Abhi ke numbers se har untagged nariyal ka kind 1 hone ka chance nikaalo. Tagged pakka apni kind ka hai.
2. Paanchon numbers **saare** `n` par dobara fit karo, har nariyal har kind mein apne chance jitna gina jaaye. Variance **naya** mean use karta hai.

`floor` se chhota variance `floor` se badlo, shuru mein aur har round mein.

**$q, m_0, v_0, m_1, v_1$ aur score return karo**: final numbers par poore dher ki likelihood ka natural log. Kind $c$ wala tagged nariyal us kind ka chance guna $f_c(x)$ deta hai; untagged dono kinds ka jod; logs jodo.

Weights dono bells se bahut door ho sakte hain. Inputs ko mat badalna.
