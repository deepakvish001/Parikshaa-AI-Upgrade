Dot product se har customer ke `k` best offers dhundho, aur gino ki norm-order wala early-stopping scan kitne offers score karta.

**`best_offers(items, queries, k)` likho.** `items` `(n, d)` aur `queries` `(m, d)` integer arrays hain. Offer $x$ ka customer $q$ ke liye **score** $q \cdot x = \sum_i q_i x_i$ hai.

Scan, har customer ke liye:

- Offers ko **sabse lambi** row se chhoti ki taraf chalta hai, $\|x\| = \sqrt{\sum_i x_i^2}$; barabar lambai: chhoti row pehle.
- Ab tak ke `k` best scores rakhta hai; inme sabse chhota $w$.
- Agli row $x$ score karne se pehle: `k` scores pehle se hon aur $\|q\| \cdot \|x\| < w$ ho to **hamesha ke liye ruk jaata hai**. Warna row score karta hai.

**Do arrays return karo:** `best` `(m, k)`, `k` best offers ke row numbers (0 se), best pehle, barabar score par chhoti row pehle; aur `looked`, length `m`, har customer ke score kiye rows.

`looked` theek wahi ho jo walk deta, chahe tum row-row na chalo. Dono sides barabar hon to scan aage badhta hai. Check exact numbers par hai: rounded square roots barabar sides ko alag dikha sakte hain. Inputs ko mat badalna.
