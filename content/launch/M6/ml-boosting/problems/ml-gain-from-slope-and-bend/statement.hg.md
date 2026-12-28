Ek loan desk apne model mein ek aur chhota tree jodta hai. Har purane loan ke do numbers pata hain: abhi ke score par loss ki **slope** $g_i$, aur uska **mod** (bend) $h_i$, jo hamesha 0 se upar hai. Agar ek leaf apne saare loans ke score mein $w$ jode, to us leaf ki cost lagbhag ye hai:

$$\text{cost}(w) = G w + \frac{1}{2} (H + \lambda) w^2 + \gamma$$

Yahan $G$ leaf ke loans ke $g_i$ ka sum hai aur $H$ unke $h_i$ ka sum, $\lambda$ (`lam`) $w$ ko chhota rakhta hai, aur $\gamma$ (`gamma`) ek leaf rakhne ka tay daam hai. Har leaf wahi $w$ leti hai jisse uski apni cost sabse kam ho.

Abhi saare loans ek hi leaf mein hain. Ek **cut** ek feature aur ek threshold leta hai: loan ki value threshold se `<=` ho to wo left jaata hai, warna right. Cut ka **gain** hai: ek leaf ki sabse kam cost, minus do nayi leaves ki sabse kam costs ka sum.

**`best_cut(X, g, h, lam, gamma, min_h)` likho.** `X` ka shape `(n, d)` hai. Sabse bade gain wale cut ke liye `(gain, feature, threshold, w_left, w_right)` return karo.

- Threshold feature ki do alag padosi values ke theek beech mein hota hai.
- Cut tabhi chalega jab dono taraf $h$ ka sum kam se kam `min_h` ho. `1e-9` se kam farq wale sums barabar maane jaate hain.
- Sabse bade gain se `1e-9` se kam farq wale gains barabar maane jaate hain: sabse chhota feature lo, phir sabse chhota threshold.
- Agar kisi allowed cut ka gain `1e-9` se upar nahi hai, to gain 0, feature -1, threshold 0, aur bina kati leaf ka sabse achha $w$ do baar return karo.

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
