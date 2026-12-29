Un functions mein **bugs dhoondho** jo sachche box ko **anchor** se offsets aur wapas banate hain.

Boxes aur anchors `cx, cy, w, h` hain. Anchor $(a_x, a_y, a_w, a_h)$, box $(x, y, w, h)$ aur weights $(k_x, k_y, k_w, k_h)$ ke liye `encode` ko ye return karna chahiye (natural log)

$$t_x = k_x \cdot \frac{x - a_x}{a_w}, \quad t_y = k_y \cdot \frac{y - a_y}{a_h}, \quad t_w = k_w \cdot \log \frac{w}{a_w}, \quad t_h = k_h \cdot \log \frac{h}{a_h}$$

`decode` pehle har number ko uske weight se divide karta hai, $d = t / k$, phir ye return karna chahiye

$$x = a_x + d_x \cdot a_w, \quad y = a_y + d_y \cdot a_h, \quad w = a_w \cdot \exp(\min(d_w, L)), \quad h = a_h \cdot \exp(\min(d_h, L))$$

$L$ `limit` hai; chhoti side par koi limit nahi.

**Team ne kya dekha.**

- Square anchors aur saare weights 1 par har test pass.
- Lambe flat anchors par encode phir decode wahi box deta hai, lekin doosri team ke sahi model ke numbers cars ko galat oonchai par rakhte hain.
- Weights `10 10 5 5` par lambi buses bahut chhoti aati hain.

**`encode(anchors, boxes, weights)` aur `decode(anchors, deltas, weights, limit)` theek karo.** Boxes `(n, 4)` float arrays hain, `weights` mein 4 numbers, dono naya `(n, 4)` array return karte hain. Inputs ko mat badalna.
