Ek parcel company ka app har customer ko kuch offers dikhata hai. Offer `items` ki ek row hai, customer `queries` ki ek row, sab poore numbers. Customer $q$ ke liye offer $x$ ka **score** $q \cdot x = \sum_i q_i x_i$ hai. App ko sabse bade score wale `k` offers dikhane hain.

Har offer ka score nikalne se battery khatam hoti hai, isliye phone har customer ke liye alag se aise kaam karta hai:

- Wo offers par **sabse lambi** row se sabse chhoti row tak chalta hai, jahan lambai $\|x\| = \sqrt{\sum_i x_i^2}$ hai. Barabar lambi rows mein chhota row number pehle aata hai.
- Wo ab tak ke `k` sabse achhe scores rakhta hai. Maano $w$ in `k` scores mein sabse chhota hai.
- Agli row $x$ ka score nikalne se pehle wo dekhta hai: agar `k` scores haath mein hain aur $\|q\| \cdot \|x\| < w$ hai, to wo **hamesha ke liye ruk jaata hai**. Warna us row ka score nikalta hai.

**`best_offers(items, queries, k)` likho.** `items` shape `(n, d)` ka integer array hai aur `queries` shape `(m, d)` ka. Do arrays return karo: `best`, shape `(m, k)`, har customer ke `k` sabse achhe offers ke row numbers (0 se), sabse achha pehle, aur barabar score mein chhota row number pehle; aur `looked`, lambai `m`, ki phone ne har customer ke liye kitni rows ka score nikala.

`looked` theek wahi number ho jo upar wali chaal deti hai, par tumhe ek ek row chalna zaroori nahi. Check mein "barabar" aaye to phone aage badhta hai. Check exact numbers par hai: square root round hone se do barabar sides alag dikh sakte hain. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
