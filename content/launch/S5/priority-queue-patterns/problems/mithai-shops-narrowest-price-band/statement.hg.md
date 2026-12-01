Har Diwali, Lucknow ki ek housing society ki residents' committee ek tasting stall lagati hai. Wo **`k` halwai shops me se har ek se mithai ki ek tray** khareedti hai, aur members sabse achhi ke liye vote karte hain. Vote ko fair rakhne ke liye committee chahti hai ki trays ki keemat lagbhag ek jaisi ho: saare chune hue prices ek **price band** `[lo, hi]` ke andar hon jo jitna ho sake utna patla ho.

Shop `j` `m[j]` prices par trays bechti hai, non-decreasing kram me diye gaye (ek hi price ek se zyada baar aa sakta hai). Band `[lo, hi]` **good** hai agar har shop ke paas kam se kam ek price `p` ho jiska `lo ≤ p ≤ hi`. Uski width `hi − lo` hai.

**Har festival ke liye sabse patla good band `lo hi` print karo, aur kitne alag good bands ki width yahi sabse chhoti hai.** Agar kai sabse patle bands hon, to sabse chhote `lo` wala print karo. Sabse chhoti width ke do bands alag hain agar unke `lo` alag hon. (Sabse patla band hamesha asli prices par shuru aur khatam hota hai, isliye aise bands ginti me seemit hain.)

Width 0 ka band allowed hai: agar ek price har shop bechti hai, to `[p, p]` good hai.

Kul `t` festivals (test cases) hain. Function `narrowestBand(shops)` likho (Python aur C me: `narrowest_band`) jo ek festival ke `lo`, `hi` aur ginti lautaye. `10^5` tak prices aur `10^5` tak shops ho sakti hain, isliye har mumkin `lo` ke liye har shop jaanchna bahut dheema hai.
