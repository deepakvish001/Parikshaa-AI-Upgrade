Gradient aur Hessian se ek leaf ka best split nikaalo, boosted trees ki tarah.

Har row ka slope $g_i$ aur bend $h_i > 0$ hai. Leaf apni rows ke score mein $w$ jode to uska cost lagbhag hai

$$\text{cost}(w) = G w + \frac{1}{2} (H + \lambda) w^2 + \gamma$$

$G$ aur $H$ leaf mein $g_i$ aur $h_i$ ke jod hain, $\lambda$ `lam` hai, $\gamma$ (`gamma`) leaf rakhne ki price. Har leaf wo $w$ leta hai jisse uska cost sabse chhota ho. **Cut** ek feature aur threshold hai: value `<=` threshold ho to row left. **Gain** ek leaf ka sabse chhota cost minus do naye leaves ke sabse chhote costs ka jod.

**`best_cut(X, g, h, lam, gamma, min_h)` likho.** `X` ka shape `(n, d)` hai. Sabse bade gain ke liye **`(gain, feature, threshold, w_left, w_right)` return karo**.

- Threshold feature ki do padosi alag values ke beech ka midpoint hai.
- Cut tabhi allowed jab dono taraf $h$ ka jod kam se kam `min_h` ho. `1e-9` se kam farak wale jod barabar.
- Sabse bade se `1e-9` se kam farak wale gains barabar: sabse chhota feature, phir sabse chhota threshold.
- Kisi allowed cut ka gain `1e-9` se upar na ho to gain 0, feature -1, threshold 0, aur bina kate leaf ka best $w$ do baar.

Inputs mat badalna.
