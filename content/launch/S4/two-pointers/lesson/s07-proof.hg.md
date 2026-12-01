Two pointers n(n-1)/2 me se zyada se zyada n - 1 pairs jaanchta hai. Wo sahi pair ke aage se kabhi kyun nahi nikal jaata?

Maan lo ek pair positions `p < q` par hai, `a[p] + a[q] = target` ke saath. Shuru me `l = 0` aur `r = n - 1`, to `l ≤ p` aur `r ≥ q`. Pointers sirf andar ki taraf badhte hain, to unme se ek pehle apni jagah pahunchta hai.

**Case 1: `l` `p` par pahunchta hai jab `r ≥ q` hai.** Jod `a[p] + a[r]` hai. Array sorted hai aur `r ≥ q`, to `a[r] ≥ a[q]`. To jod kam se kam target hai. Agar bada hai, to code `r` ko left le jaata hai aur `l` ko `p` par chhodta hai. Ye tab tak hota hai jab tak `r` neeche `q` tak na aa jaaye, jahan jod theek target hai.

**Case 2: `r` `q` par pahunchta hai jab `l ≤ p` hai.** Ye aaine ki ulti tasveer hai. Ab jod zyada se zyada target hai, to code `l` ko right le jaata hai jab tak wo `p` tak na pahunche.

To `l` kabhi `p` ke aage nahi koodta, aur `r` kabhi `q` ke aage nahi. Pair hamesha milta hai.

Ek tasveer madad karti hai. Saare jod ek n × n table me likho, row `l` aur column `r`. Jod right ki taraf badhte hain aur neeche ki taraf bhi. Two pointers ka har kadam bache hisse ke ek kone ko dekhta hai. Agar kona bahut chhota hai, to uski poori row chhoti hai, to kadam wo row mita deta hai. Agar bahut bada hai, to kadam poora column mita deta hai. Koi kadam sahi jod wala cell nahi mitata.

> **Note:** Proof ko ek hi cheez chahiye: sorted data, taaki ek move ek value ko **har** partner ke liye bahar kar de.
