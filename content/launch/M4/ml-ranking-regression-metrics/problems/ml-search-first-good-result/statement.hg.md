`k` ki kai values ke liye nikaalo ki har search ka pehla achha result kitni jaldi aata hai. Matrix `rel` ki row $i$ screen ke kram mein ek search hai: achhe result ke liye `1`, bure ke liye `0`.

Shopper sirf pehle $k$ results dekhta hai. $r_i$ search $i$ ke pehle achhe result ki jagah hai (**1** se gini). Search $k$ par tabhi gini jaati hai jab usme achha result ho aur $r_i \le k$. $q$ searches hon to:

$$\text{hit}(k) = \frac{1}{q} \cdot \#\{i : r_i \le k\}$$

$$\text{MRR}(k) = \frac{1}{q} \sum_{i:\ r_i \le k} \frac{1}{r_i}$$

Jiske pehle $k$ mein koi achha result nahi wo dono mein 0 deti hai, par $q$ mein **tab bhi gini** jaati hai. Pehle ke baad wale achhe results se kuch nahi badalta. $k$ row se bada ho to shopper poori row dekhta hai.

**`first_good(rel, ks)` likho.** `rel` 0 aur 1 ka matrix hai, har search ki ek row, aur `ks` 1-D integer array jiski values kisi bhi kram mein aur repeat ho sakti hain. `ks` jitne lambe **do 1-D arrays return karo**: har `k` ka hit rate aur MRR, `ks` ke kram mein. Inputs mat badalna.
