`L` layers ko line me khadi machines (**sheds**) ke liye saath wale groups me kaato, taaki `m` parcels ka order sabse jaldi khatam ho.

Har group me kam se kam ek layer, aur zyada se zyada `most` sheds.

- Layer `i` ek parcel ke liye `time[i]` seconds aur `memory[i]` units jagah leti hai. Ek shed ki layers milakar zyada se zyada `limit` units le sakti hain.
- Line layer `i` ke theek baad kate, to us cut ke dono sheds har parcel par `belt[i]` seconds khote hain: pehle wala belt load karne me, baad wala unload karne me. `belt` ki aakhri value hamesha 0 hai.
- To shed ko ek parcel ke liye apni layers ka time, plus pehle aur baad ke cut ka belt time (jahan ho) chahiye.

Saari belts ek beat par saath chalti hain, jo sabse slow shed ke time jitni hai. Har beat me har parcel ek shed aage. `k` sheds aur beat $B$ ke saath `m` parcels ka order khatam hota hai

$$(m + k - 1) \cdot B$$

seconds me. Har order ke liye line nayi kaati ja sakti hai.

**`sheds_for_orders(time, memory, belt, limit, most, orders)` likho.** Pehle teen `L` length ke 1-D integer arrays hain, `orders` har order ke size `m` wala 1-D integer array. Har order ke liye best cutting ke sheds ki ginti aur finish time return karo. Kai ginti same sabse kam time dein to **sabse kam** sheds lo. Koi cutting memory limit me fit na ho to har order ke liye 0 sheds aur time −1. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
