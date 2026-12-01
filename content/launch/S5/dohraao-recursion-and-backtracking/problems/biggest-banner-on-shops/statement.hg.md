Navratri se pehle, ek chhote shehar ke Lajpat Market ke vyapari apni dukaanon ki row par ek bada kapde ka banner lagana chahte hain. `n` dukaanein saath-saath hain, left se `0` se `n - 1` tak numbered. Dukaan `i` `w_i` metre chaudi hai, aur uske chhajje ka nichla hissa sadak se `h_i` centimetre upar hai.

Banner ek rectangle hai. Wo chhajjon ke neeche, **saath-saath ki dukaanon** ke ek hisse par latakta hai, dukaan `l` se dukaan `r` tak (`l ≤ r`):

- uski **chaudai** un dukaanon ki kul chaudai hai, `w_l + w_{l+1} + ... + w_r` metre;
- uski **unchai** hisse ke **sabse neeche** chhajje tak hi ho sakti hai, `min(h_l, ..., h_r)` centimetre, kyunki use har us chhajje ke neeche fit hona hai jiske neeche se wo guzarta hai.

To hissa `l..r` par sabse bade banner ka area `min(h_l, ..., h_r) × (w_l + ... + w_r)` hai, centimetre-metre me.

**Sabse achhe hisse par banner ka sabse bada area print karo.** Ek dukaan ka hissa bhi chalta hai.

Ek function `bestArea(h, w, lo, hi)` likho (Python aur C me: `best_area`) jo dukaanon `lo..hi` ke andar ke kisi hisse par banner ka sabse bada area lautaaye. Jawab `bestArea(h, w, 0, n - 1)` hai.

`10^5` tak dukaanein ho sakti hain, to lagbhag `5 · 10^9` hisse hain. Ek area `10^9 × 10^9 = 10^18` tak ja sakta hai: 64-bit integers lo (C++ aur C me `long long`, Java me `long`).
