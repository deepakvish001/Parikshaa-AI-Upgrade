## Samasya

**Har takeover ke baad raaste ke pieces aur abhi takeover karne wale guard ke kilometres batao.**

```text
Input    Output
10 6     3 4
3 6 1    4 4
5 8 2    2 8
1 4 2    4 1
4 4 1    3 9
9 10 2   1 10
1 10 1
```

Order 1 pieces 1-2 (koi nahi), 3-6 (guard 1), 7-10 (koi nahi) banata hai. Order 3, 1-4 guard 2 ko deta hai, jiske paas 5-8 pehle se hai, to 1-8 ek piece hai.

## Samasya samjho

- Sirf pieces ki seemaayein matter karti hain, to `n` bahut bada ho sakta hai.
- Ek order kisi piece ko left sire, right sire ya dono par kaat sakta hai.
- Barabar padosiyon ko jodna zaroori hai.

> **Note:** Jab koi aur kisi guard ka hissa leta hai to uske kilometre ghat-te hain, to lengths ghatani padti hain.

## Hal tak pahuncho

### Example 1: 8 km ka raasta

Order `2 5 1` se pieces 1, 2-5, 6-8: teen pieces, 4 km. Order `4 6 2` dono padosiyon ko kaatta hai: 1, 2-3, 4-6, 7-8. Guard 2 ke paas 3 km. Order `4 6 1` beech ko guard 1 bana deta hai, jo 2-3 se jud jaata hai: pieces 1, 2-6, 7-8.

**Kyun ye example?** Isme dono taraf cut aur phir ek join dikhta hai.

### Brute force

Har order par pieces ki poori list dobara banao. 100000 orders me list khud 100000 se badi ho sakti hai, to karib 10^10 steps.

### Optimal

Piece ke pehle kilometre se guard wala ordered map rakho. `l` aur `r + 1` par key jodo, unhe dhakne wale guard ko copy karke. `l` se `r` tak ki keys par chalo, har length uske guard se ghatao aur erase karo. `l` ko `g` ke saath insert karo aur length `g` me jodo. Phir dono padosi dekho aur barabar wale jodo. Order zyada se zyada teen keys jodta hai aur har key ek hi baar erase hoti hai, to kul O(q log q).

## Code likho

Input padho, `guardPath` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:forest-guard-stretches-pieces-run]]

Time complexity O(q log q) in all hai aur extra space O(q) hai.

Aam galti: `r + 1` wala cut bhoolna. Right wala hissa chupchaap naya guard ya bina guard wala ban jaata hai.

**Kilometres nahi, seemaayein store karo.**
