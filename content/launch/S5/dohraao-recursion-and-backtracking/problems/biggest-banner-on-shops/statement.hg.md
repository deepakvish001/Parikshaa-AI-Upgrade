Alag unchai aur chaudai wali chhajjon ki row ke neeche sabse bada rectangle dhoondho.

`n` dukaanein saath-saath hain, `0` se `n - 1` numbered. Dukaan `i` `w_i` metre chaudi hai aur uska chhajja sadak se `h_i` centimetre upar.

Banner **saath-saath** ki dukaanon `l` se `r` (`l ≤ r`) par latakta hai. Uski chaudai `w_l + w_{l+1} + ... + w_r` hai, aur unchai sabse neeche wale chhajje `min(h_l, ..., h_r)` tak. To area `min(h_l, ..., h_r) × (w_l + ... + w_r)` hai.

**Sabse acche stretch `l..r` par banner ka sabse bada area print karo.** Ek dukaan bhi chalti hai.

`bestArea(h, w, lo, hi)` likho (Python aur C me: `best_area`) jo dukaanon `lo..hi` ke andar ke stretch ka sabse bada area lautaye. Jawab `bestArea(h, w, 0, n - 1)` hai.

`10^5` dukaanein ho sakti hain, lagbhag `5 · 10^9` stretches. Area `10^9 × 10^9 = 10^18` tak: 64-bit integers use karo (C++ aur C me `long long`, Java me `long`).
