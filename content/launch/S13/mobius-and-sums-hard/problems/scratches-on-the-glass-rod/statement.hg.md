Ek chemist ke paas `1` length ki glass rod hai. Wo us par `n` rounds me nishaan lagati hai. Round `k` me, `k = 1, 2, ..., n` ke liye, wo poori rod ko `k` barabar hisson me baantti hai aur do hisson ke beech ke har point par nishaan lagati hai. Agar kisi point par pehle se nishaan hai, to wahan kuch nahi badalta. Round `1` me koi nishaan nahi lagta.

Phir wo rod ko har nishaan par tod deti hai.

Pata chalta hai ki har tukde ki length `1 / f` hoti hai, jahan `f` ek whole number hai. Hum `f` ko us tukde ki **fineness** kehte hain.

**Saare tukdon ki fineness ka sum batao, modulo `998244353`.**

Jaise `n = 3` par nishaan `1/3`, `1/2` aur `2/3` par hain. Tukdon ki lengths `1/3`, `1/6`, `1/6` aur `1/3` hain, to sum `3 + 6 + 6 + 3 = 18` hai.

Function `sumOfFineness(n)` likho (Python aur C me: `sum_of_fineness`) jo ye sum modulo `998244353` lautaye.
