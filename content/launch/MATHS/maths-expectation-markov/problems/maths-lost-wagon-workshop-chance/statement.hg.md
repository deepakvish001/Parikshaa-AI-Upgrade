Ek tree me `n` junctions `n - 1` tracks se jude hain. Har junction ka ek type `t` hai:

- `0`: saada junction,
- `1`: **workshop** shed,
- `2`: **scrap** shed.

Saade junction par wagon kisi ek padosi junction par ludhak jaata hai, har ek par barabar chance se. Shed (type `1` ya `2`) par wo hamesha ke liye ruk jaata hai. Shed se kai tracks jude ho sakte hain, aur kam se kam ek shed hai.

**Har junction `v` ke liye batao ki `v` se shuru hone wala wagon kis probability se workshop me rukega.** Probability fraction `a/b` hai; `a * b^(-1)` modulo `998244353` do, jahan `b^(-1)` ko `b` se multiply karne par `1` milta hai.

Function `workshopChance(n, t, parent)` likho (Python aur C me: `workshop_chance`) jo junctions `1..n` ki `n` values lautaye.
