## Samasya

**Theek `K` rods chuno jinki total length `T` ho, sabse kam price par.**

```text
Input    Output
3 9 47   64
3 4
5 9
8 11
```

47 metre ki nau rods, 3 metre wali nau rods se 20 metre zyada hain. 8 metre ki chaar rods theek 4 · 5 = 20 laati hain, aur price 64 hai.

## Samasya samjho

- Rods ki ginti aur length dono exact hain.
- Sirf sabse chhoti rod se upar ki length matter karti hai; aisi sabse badi value ko `D` kaho.
- `K` ek billion ho sakta hai, `D` zyada se zyada 499.

> **Note:** Prices ka koi niyam nahi, to lambi rod sasti bhi ho sakti hai.

## Hal tak pahuncho

### Example 1: chhe rods ke do halves

Chhe rods lo jo sabse chhoti se 0, 0, 1, 4, 5, 5 metre upar hain. Padosiyon ke pairs 0-0, 1-4 aur 5-5 hain, aur fark 0, 3 aur 0. Har pair ki badi rod us half ko do jo peeche hai. Halves 0 + 4 + 5 = 9 aur 0 + 1 + 5 = 6 hain.

**Kyun ye example?** Pairs ke fark milkar zyada se zyada `D` hote hain, yahan 5, to halves kabhi isse zyada door nahi hote.

### Brute force

Saari lengths par ek ek rod jodne me 10^18 se kahin zyada steps lagte hain.

### Optimal

Maano line `k` rods ko `k · T / K` metre deti hai. Maano `2k` rods ka ek total apni line se `D` ke andar hai. Uski rods ko upar ki tarah baanto. Har half aadhe total se `D/2` ke andar hai, to `k` ki line se `D/2 + D/2 = D` ke andar hai. Odd ginti me ek rod hatao: agar total line se upar hai to average jitni ya lambi rod, warna average jitni ya chhoti. Baaki `D` ke andar rehta hai. To rods ki har ginti ke liye karib `2D` totals kaafi hain. `K` ko binary me padho. Har digit do halves jodkar rods double karta hai, aur digit 1 ek rod jodta hai. Dono me karib `D²` steps lagte hain.

## Code likho

Input padho, `cheapestString` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:exact-rods-to-well-bottom-run]]

Time complexity O(D² · log K), D is the longest length minus the shortest hai aur extra space O(D) hai.

Aam galti: sirf barabar halves jodna.

**Ek bada exact chunaav do lagbhag barabar chhote chunaavon se banta hai.**
