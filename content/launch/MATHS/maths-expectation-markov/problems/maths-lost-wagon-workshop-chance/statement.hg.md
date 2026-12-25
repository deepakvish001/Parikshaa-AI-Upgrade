Ek railway yard me `n` junctions `n - 1` tracks se aise jude hain ki har junction se har junction tak ja sakte hain (ek tree). Har junction ka ek type `t` hai:

- `0`: saada junction,
- `1`: **workshop** shed,
- `2`: **scrap** shed.

Ek khula wagon kisi junction par khada hai. Saade junction par hone par wo kisi ek padosi junction par ludhak jaata hai, har ek par barabar chance se. Shed (type `1` ya `2`) par pahunchte hi wo hamesha ke liye wahin ruk jaata hai. Shed se kai tracks jude ho sakte hain.

**Har junction `v` ke liye batao ki `v` se shuru hone wala wagon kis probability se workshop me rukega.** Kam se kam ek shed zaroor hai.

Probability ek fraction `a/b` hai. `a * b^(-1)` modulo `998244353` do, jahan `b^(-1)` ko `b` se multiply karne par `1` milta hai.

Function `workshopChance(n, t, parent)` likho (Python aur C me: `workshop_chance`) jo junctions `1..n` ke `n` values lautaye.
