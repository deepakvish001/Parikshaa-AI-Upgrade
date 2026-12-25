## Samasya

**m rubies ke gol placements gino jahan har gap a se b tak ho, aur ghumayi hui copies ek hi design hon.**

```text
Input     Output
8 4 0 2   6
```

`8 4 0 2` me gaps ka sum 4 hai aur har gap zyada se zyada 2, aisi chhe gol lists banti hain.

## Samasya samjho

- Sirf gaps ka ghera matter karta hai.
- Kuch na badalne wala ghumaav tabhi hota hai jab kangan chhota block dohraye.
- Dono limits har gap par lagti hain, ghera band karne wale gap par bhi.

> **Note:** Seedhi ginti ko sirf `n` ya `m` se divide karna galat hai, kyunki dohrane wale design kam baar gine jaate hain.

## Hal tak pahuncho

### Example 1: Ek chhota kangan

`n = 4`, `m = 2`, gaps 0 se 2 lo. Gap lists (0,2), (1,1), (2,0) hain. Pehli aur teesri ek design hai, to 2 design.

**Kyun ye example?** List (1,1) khud apna ghumaav hai, isliye seedha 2 se divide karne par 1.5 aata.

### Brute force

Khaanon ka har set try karna binomial coefficient jitna hai, `n = 10^6` par namumkin.

### Optimal

Burnside se answer saare ghumaavon par fixed kangano ka average hai. `d` dohrav wala ghumaav `d` barabar blocks wale kangan fix karta hai, to `d` ko `n` aur `m` dono ko divide karna hoga. `n/d` khaane aur `m/d` rubies wala block gap lists ki ginti guna `n/m` tareekon se banta hai. Aise `phi(d)` ghumaav hain, aur `d` par sum ko `m` se divide karne par answer milta hai. Limit wali gap lists stars and bars aur `b` se bade gaps par inclusion-exclusion se aati hain.

## Code likho

Input padho, `countBangles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:turning-bangle-rubies-bounded-run]]

Time complexity O(n + σ(gcd(n, m)) + √n) hai aur extra space O(n) hai.

Aam galti: `phi(d)` bhool jaana, ya `m` ke wo divisors lena jo `n` ko divide nahi karte.

**Har divisor ke fixed points gino, phir average lo.**
