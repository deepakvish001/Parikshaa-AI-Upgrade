Hal kiye udaharan 1 se 4 operations, bounds, multiset aur ranges wale sections me hain. 5th sab ideas ko jodta hai.

**Hal kiya udaharan 5: sabse paas ka pichhla price.** Ek dukaan roz 1 price likhti hai. Har din aaj ke price ke sabse paas wala pichhla price dhoondho, aur ant me sabse chhota gap. Har pichhla din check karna O(n²) hai. Pichhle prices ke sorted set me sirf 2 candidates maayne rakhte hain: aaj ke price se ≥ sabse chhota (`lower_bound`, `ceiling`) aur usse neeche sabse bada (1 step peeche, `lower`). Baaki har price zyada door hai. Har din O(log n) ka hai, to n din O(n log n) ke.

| Day | Price | Pichhle prices | Neeche, upar | Sabse paas, gap |
|---|---|---|---|---|
| 3 | 35 | 20 50 | 20, 50 | 20, 15 (barabari: neeche wala rakho) |
| 5 | 40 | 20 35 50 80 | 35, 50 | 35, 5 |
| 6 | 36 | 20 35 40 50 80 | 35, 40 | 35, 1 |

Aaj ka price query ke **baad** insert karo, warna har din gap 0 ke saath khud se match karega.
