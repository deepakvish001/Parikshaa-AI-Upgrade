Gaon ke mele ke liye scout troop ke ladke ek chhoti nadi ke paar rassiyan baandhte hain. Baayein kinare par `n` khambe ek line me hain, upar ki dhaara se neeche ki taraf `1` se `n` tak numbered; daayein kinare par bhi `n` khambe isi tarah numbered hain. Rassi `i` baayein khambe `i` aur daayein khambe `p[i]` se bandhi hai. Har daayein khambe par theek ek rassi hai, to `p` `1..n` ka permutation hai.

Do rassiyan `i < j` theek tab **cross** karti hain jab `p[i] > p[j]`: rassi `i` rassi `j` se upar shuru hoti hai par usse neeche khatam hoti hai. To crossing pairs ki ginti `p` ke **inversions** ki ginti hai.

Phir troop leader Irfan `q` order dete hain. Har order hai "**rassi `x` aur `y` ke daayein sire badlo**": rassi `x` daayein khambe `p[y]` par jaati hai aur rassi `y` daayein khambe `p[x]` par. Badlaav bane rehte hain; har order rassiyon par waise kaam karta hai jaise pichhle orders ne unhe chhoda. `x` `y` ke barabar ho sakta hai (kuch nahi badalta) aur `x` `y` se bada ho sakta hai.

**Kisi bhi order se pehle crossing pairs ki ginti print karo, aur phir har order ke baad.**

Teen functions likho:

- `sortCount(a, lo, hi)` (Python me `sort_count(a, tmp, lo, hi)`, C me `sort_count`): `a[lo..hi]` ko merge sort karo aur uske inversions lautao;
- `countCrossings(p)` (Python aur C me: `count_crossings`): pehli ginti, `p` ki copy par `sortCount` se;
- `swapDelta(p, x, y)` (Python aur C me: `swap_delta`): rassi `x` aur `y` ke sire badalne par ginti kitni badalti hai, sab kuch dobara gine **bina**. Sirf pair `(x, y)` khud aur `x` aur `y` ke beech ki rassiyan badal sakti hain; sirf unhe dekho, to ek order ka kharcha `O(|x − y|)` hai.

Ginti `4999950000` tak ja sakti hai, `2147483647` se aage: 64-bit numbers lo (C++ aur C me `long long`, Java me `long`).
