Prakash ji Mumbai ke Zaveri Bazaar me ek chhoti jewellery shop chalate hain. Har shaam wo apni diary me 10 gram sone ki keemat likhte hain. `n` dinon me diary me keematein `p[0], p[1], ..., p[n - 1]` hain, rupees me, dinon ke kram me.

Unke customers ek hi cheez par baat karna pasand karte hain: **regret**. Jis customer ne din `i` par sona khareeda, aur phir baad ke kisi din `j` par **kam** keemat dekhi, use farak ka regret hota hai. Dinon ke har pair `i < j` ke liye:

- agar `p[i] > p[j]`, to pair ka regret `p[i] - p[j]` rupees hai;
- agar `p[i] ≤ p[j]`, to pair ka koi regret nahi (regret 0). Barabar keematein koi regret nahi detin.

Diary ka **total regret** dinon ke **saare** pairs ke regrets ka jod hai.

Udaharan ke liye, keematein `5 3 8 2 6` me regret wale pairs hain `5` aur `3` (2), `5` aur `2` (3), `3` aur `2` (1), `8` aur `2` (6), aur `8` aur `6` (2). Total regret `14` hai.

**Diary ka total regret print karo.**

Function `totalRegret(p)` likho, jo total regret lautata hai. Python aur C me naam `total_regret` hai. `100000` tak dinon me lagbhag `5 · 10^9` pairs hain, isliye har pair check karna bahut hi dheema hai.
