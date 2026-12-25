## Samasya

**Do same padosiyon ko doosri tarah ki ek patti se badalte hue sabse chhoti possible line ki length nikalo.**

```text
Input   Output
3       1
MMNM    2
MN      1
MNMNN
```

Pehli aur teesri line me padosi same hain aur unka sum 3 se divide nahi hota, to ek patti possible hai. Doosri line `MN` me koi padosi same nahi.

## Samasya samjho

- Adla-badli ke liye ek hi tarah ke do padosi chahiye.
- Adla-badli ka kram tumhara hai, aur usse badalta hai ki aakhir me kya bachega.
- Har line alag hai.

> **Note:** Jis line me koi padosi same nahi, wo atki hui hai, chahe kitni bhi lambi ho.

## Hal tak pahuncho

### Example 1: ek line jiska sum 3 se divide hota hai

`MMMN` lo. Values 1, 1, 1 aur 2 hain, to sum 5 hai aur ek patti possible hai: `MMMN` pehle `MNN`, phir `MM`, phir `N` banta hai. Ab `MMMM` lo: sum 4 hai, aur phir ek hi patti bachti hai. Par `MMM` ka sum 3 hai: wo `NM` ya `MN` banta hai aur 2 par ruk jaata hai.

**Kyun ye example?** Isse dikhta hai ki sum modulo 3 kya hone deta hai aur kya nahi.

### Brute force

Line ke har tukde ke liye har split try karke dekho ki wo kaunsi ek patti ban sakta hai. Ye cubic hai, 200000 pattiyon ke liye bahut slow.

### Optimal

`M` ko value 1 aur `N` ko value 2 do. `MM` badalne par 2 ka 2 rehta hai, aur `NN` badalne par 4 ka 1 banta hai. Isliye sum modulo 3 kabhi nahi badalta. Ek patti ki value 1 ya 2 hoti hai, to 3 se divide hone wale sum ko kam se kam 2 pattiyan chahiye. Jis line me ek bhi same joda hai, use sahi kram se hamesha is bound tak laya ja sakta hai. Bina same jode wali line waisi hi rehti hai.

## Code likho

Input padho, `shortestRow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:leaf-row-trade-until-shortest-run]]

Time complexity O(n) per row hai aur extra space O(1) hai.

Aam galti: jo pehla same joda dikhe use turant badal dena. Isse lambi alternating line bach sakti hai, jabki behtar kram 1 ya 2 tak pahunchta hai.

**Jab moves ka kram free ho, to wo cheez dhundo jise koi move nahi badal sakta.**
