Car detector box ko seedhe predict nahi karta. Wo ek pehle se bana box leta hai, yaani **anchor**, aur chaar chhote numbers predict karta hai jo use khiskate aur kheenchte hain. `encode` training ke liye asli box se ye numbers banata hai. `decode` predicted numbers ko wapas box mein badalta hai.

Har box aur anchor `cx, cy, w, h` likha hai: beech ka point, width aur height. Anchor $(a_x, a_y, a_w, a_h)$, box $(x, y, w, h)$ aur chaar weights $(k_x, k_y, k_w, k_h)$ ke liye `encode` ko ye return karna chahiye

$$t_x = k_x \cdot \frac{x - a_x}{a_w}, \quad t_y = k_y \cdot \frac{y - a_y}{a_h}, \quad t_w = k_w \cdot \log \frac{w}{a_w}, \quad t_h = k_h \cdot \log \frac{h}{a_h}$$

jahan log natural logarithm hai. `decode` pehle har number ko uske weight se divide karta hai, $d = t / k$, aur phir use ye return karna chahiye

$$x = a_x + d_x \cdot a_w, \quad y = a_y + d_y \cdot a_h, \quad w = a_w \cdot \exp(\min(d_w, L)), \quad h = a_h \cdot \exp(\min(d_h, L))$$

Yahan $L$ `limit` hai. Ye kisi bekaabu prediction ko anant bada box banane se rokta hai. Chhoti taraf koi limit nahi hai.

**Starter mein team ke do functions hain, aur wo galat hain.** Team ne ye dekha:

- Square anchors ho aur chaaron weights 1 ho, to har test pass hota hai.
- Lambe chapte anchors ke saath bhi box ko encode karke decode karne par wahi box wapas milta hai. Par doosri team ke sahi model ke predicted numbers cars ko galat oonchai par rakhte hain.
- Weights `10 10 5 5` ke saath lambi buses bahut chhoti nikalti hain.

**`encode(anchors, boxes, weights)` aur `decode(anchors, deltas, weights, limit)` ko theek karo.** Saare boxes `(n, 4)` float arrays hain, `weights` mein 4 numbers hain, aur dono functions naya `(n, 4)` array return karte hain. Inputs ko mat badalna.

Functions ke aas paas ka program cases padhta hai, dono ko call karta hai aur result print karta hai.
