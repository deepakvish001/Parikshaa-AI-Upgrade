## Samasya

**Zyada se zyada ek lot ko aage lao taaki sabse zyada lots apne cut-off tak poore hon.**

```text
Input      Output
4          4 3
4 1 1 2
10 9 2 9
```

Diye order me sirf lot 3 late hai. Use aage lane se lot 1 aur 2, 1 minute late hote hain, aur dono phir bhi fit hain.

## Samasya samjho

- Scale kabhi nahi rukta, isliye lot ka finishing minute ek running sum hai.
- Lot `j` move karne se sirf usse pehle wale lots late hote hain.
- Move kiya lot minute `d[j]` par poora hota hai.

> **Note:** Jo lot pehle late tha, wo aur late hokar on time nahi ban sakta.

## Hal tak pahuncho

### Example 1: ek atka hua chhota lot

d = 3, 2, 1 aur c = 5, 9, 1 lo. Finishing minute 3, 5, 6 hain, to spare time 2, 4, -5. Lot 3 move karo: use 1 minute chahiye, dono pehle wale lots ke paas kam se kam 1 spare hai, aur lot 3 on time hai. Yaani 3 lots.

**Kyun ye example?** Isse dikhta hai ki poora jawab spare times se padha ja sakta hai.

### Brute force

Har lot ke liye nayi line banao aur chalao. 50000 lots par ye karib 2.5 · 10^9 steps hain.

### Optimal

Spare ko cut-off minus normal finishing minute lo. Lot `j` move karne se baad wale lots waise hi rehte hain, pehle wale har lot ka spare `d[j]` ghatta hai, aur lot `j` minute `d[j]` par poora hota hai. To ginti hai: `d[j]` ya zyada spare wale pehle ke lots, plus 0 ya zyada spare wale baad ke lots, plus ek agar `d[j]` `c[j]` ke andar hai. Left se right chalo aur pehle ke spare times 10001 tak ki values wale Fenwick tree me rakho.

## Code likho

Input padho, `jumpQueue` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-lot-jumps-the-queue-run]]

Time complexity O(n log V) hai aur extra space O(n + V), V is the largest d hai.

Aam galti: sirf sabse kam minute wale late lot ko try karna. Tight cut-off wala lamba lot zyada faayda de sakta hai.

**Poochho ki badlav asal me kin items ko chhoota hai, aur sirf unhe gino.**
