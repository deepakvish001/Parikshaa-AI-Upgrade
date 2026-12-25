## Samasya

**Dheron se theek `k` aam becho aur sabse zyada paise kamao, jahan aam ko uske dher ka abhi ka size milta hai.**

```text
Input     Output
4 14      66
8 6 5 3
```

Dher 8, 6, 5 aur 3 hain aur 14 sales hain. Sabse bade daam pehle lete hain: 8, 7, phir 6 do baar, phir 5 teen baar aur 4 teen baar, phir 3 chaar baar. Sab milkar 66.

## Samasya samjho

- Har dher `a`, `a - 1`, aise 1 tak daam deta hai.
- Dher apne daam bade se chhote kram me deta hai, isliye sabse acche daam hamesha liye ja sakte hain.
- Jawab in sab daamon me se `k` sabse bade daamon ka jod hai.

> **Note:** Jawab lagbhag 5 × 10^17 tak ja sakta hai, isliye 64 bits chahiye, aur JavaScript me `BigInt`.

## Hal tak pahuncho

### Example 1: do dher

6 aur 4 ke dher lo aur 7 sales. Bada dher akela 6 aur 5 bechta hai, yaani 11. Ab dono 4 par hain. Do dheron ke liye 5 sales bachi hain, to do poore level 4, 4, 3, 3 bechte hain, yaani 14, aur ek aam 2 par bachta hai. Total 11 + 14 + 2 = 27.

**Kyun ye example?** Isme method ke dono hisse dikhte hain: ek poora block, phir poore level aur leftover.

### Brute force

`k` sales ko dheron me har possible tareeke se table se baanto. Isme lagbhag `n` guna `k` steps lagte hain, limit par 10^14. Priority queue se ek ek aam lena bhi billion steps leta hai.

### Optimal

Mehenga aam pehle bechne se kabhi nuksan nahi, to hume `k` sabse bade daam chahiye. Dheron ko unche se chhote sort karo aur aakhir me 0 jodo. Pehle `c` dher height `h` par hon aur agla dher `low` par, to block me `c × (h − low)` aam hain. `k` use cover kare to `low + 1` se `h` tak ke jod ka `c` guna add karo aur aage badho. Warna `k // c` poore level becho, phir `k % c` aam ek level neeche, aur ruk jao. Sorting `O(n log n)` hai aur chalna linear.

## Code likho

Input padho, `mostMoney` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mango-heaps-best-sale-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: total ko 32-bit int me rakhna, ya aakhri level ke leftover aam bhool jaana.

**Jab k bahut bada ho par heights dohrayen, to ek ek item nahi, formula se poore level becho.**
