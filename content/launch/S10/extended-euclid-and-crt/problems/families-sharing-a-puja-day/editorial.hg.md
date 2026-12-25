## Samasya

**Families ki wo jodiyan gino jinke puja ke din kabhi milte hain.**

```text
Input   Output
3       1
4 1
6 1
6 2
```

Family 1 ke din 1, 5, 9, 13 hain aur family 2 ke 1, 7, 13. Family 3 ke 2, 8, 14 sab even hain, to wo kisi se nahi milti.

## Samasya samjho

- Har line ek family hai: uska period `p` aur pehla din `s`.
- Jodi ek hi baar ginti hai, chahe kitne bhi din common hon.
- Same numbers wali do families phir bhi do families hain.

> **Note:** `n` bada hai par `p` zyada se zyada 500 hai. Jawab lagbhag 5·10^9 tak ja sakta hai.

## Hal tak pahuncho

### Example 1: periods 6 aur 10

Periods 6 aur 10 ke saath starts 1 aur 3 lo. Gcd 2 hai aur dono start odd hain, to wo milte hain: din 13 dono lists me hai. Agar doosri family ka start 4 ho, to ek ke din hamesha odd aur doosri ke even, to wo kabhi nahi milte.

**Kyun ye example?** Koi period doosre ko divide nahi karta, phir bhi jawab sirf parity par tikta hai.

### Brute force

Har jodi par `(s_i - s_j) % gcd(p_i, p_j) == 0` test karo. Ye 5·10^9 tests hain.

### Optimal

Test ko sirf period aur kisi divisor ke modulo me start chahiye. Families ko `(p, s)` se gino. Har used period `p` aur `p` ke har divisor `g` ke liye counts ko `s mod g` wale `g` buckets me jodo. Same period wali jodiyan sirf same start par takraati hain, to `c·(c-1)/2` jodo. Do alag periods ke liye `g = gcd` lo aur matching buckets ke product jodo. Periods ki jodiyan zyada se zyada 125000 hain.

## Code likho

Input padho, `clashingPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:families-sharing-a-puja-day-run]]

Time complexity O(P² · log P + n) hai aur extra space O(P²) hai.

Aam galti: ye sochna ki do families tabhi milti hain jab ek period doosre ko divide kare.

**Do congruences ka common solution tabhi hota hai jab wo gcd ke modulo me agree karen.**
