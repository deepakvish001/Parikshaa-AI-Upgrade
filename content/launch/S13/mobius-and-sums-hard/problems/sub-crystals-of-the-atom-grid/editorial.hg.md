## Samasya

**Un sub-crystals ko gino jinki thinness `n` se zyada nahi aur jo enlarged nahi hain.**

```text
Input   Output
6       178
```

Thinness 1 se 6 tak ki ginti 1, 7, 13, 35, 31 aur 91 hai. Itna chhota koi enlarged nahi hota, to jawab 178 hai.

## Samasya samjho

- Sub-crystal jodne aur ghatane par band rehta hai, isliye teen basis atoms use poora bata dete hain.
- Thinness us box ka volume hai jo ye teen atoms banate hain.
- `k` se enlarge karne par thinness `k³` guna hoti hai.

> **Note:** Basis ek hi nahi hota, isliye har sub-crystal ke liye ek standard basis chahiye.

## Hal tak pahuncho

### Example 1: thinness 4

Product 4 wale steps `(a, b, c)` se `b · c²` milta hai: (4,1,1) se 1, (1,4,1) se 4, (1,1,4) se 16, (2,2,1) se 2, (2,1,2) se 4 aur (1,2,2) se 8. Sum 35 hai.

**Kyun ye example?** Isse formula sample ke apne number se check hota hai.

### Brute force

Har triangular basis ki list banao. Unki ginti `n³` ki tarah badhti hai, bahut zyada.

### Optimal

Basis ko triangular form me lo, steps `a`, `b`, `c` ke saath. Baaki teen numbers reduce ho sakte hain, jisse `b · c²` choices bachte hain. To `F(m)`, `a · b · c ≤ m` par `b · c²` ka sum hai. Fixed `c` ke liye baaki hissa `m / c` par divisor sums ka prefix sum hai. Barabar `m / c` wale blocks par chalo. Prefix sums lagbhag `n^(2/3)` tak sieve karo, aur har badi value square-root time me nikaalo. Jawab `μ(k) · F(n / k³)` ka sum hai, aur har zaroori value phir se koi `n / j` hai.

## Code likho

Input padho, `countSubCrystals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sub-crystals-of-the-atom-grid-run]]

Time complexity O(n^(2/3) · log n) hai aur extra space O(n^(2/3)) hai.

Aam galti: enlarged walon ke liye `n / k` lena. Space me thinness `k³` ke saath badhti hai.

**Ek standard basis tay karo, to lattices ginna divisor sum ban jaata hai.**
