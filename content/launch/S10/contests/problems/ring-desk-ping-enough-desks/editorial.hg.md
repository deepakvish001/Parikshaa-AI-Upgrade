## Samasya

**K tak ke wo steps gino jinka ring me safar kam se kam m desks chhuta hai.**

```text
Input     Output
1         30
32 32 3
```

`n = 32` me step `32 / gcd(32, k)` desks ping karta hai. Ye kam se kam 3 tab hai jab gcd 1, 2, 4 ya 8 ho. Sirf step 16 aur 32 ka gcd bada hai, to ginti 30 hai.

## Samasya samjho

- Bot `n / gcd(n, k)` chaalon ke baad desk 0 par lautta hai.
- `n` se bada step `k mod n` jaisa chalta hai, par `K`, `n` se bahut bada ho sakta hai.
- `n` ke multiple wala step sirf desk 0 ping karta hai.

> **Note:** Steps par loop nahi chal sakta, kyunki K 10^18 tak hai. n tak loop bhi nahi.

## Hal tak pahuncho

### Example 1: 12 desks ka ring

`n = 12`, `K = 12`, `m = 6` lo. Wide matlab gcd zyada se zyada 2. Gcd 1: steps 1, 5, 7, 11. Gcd 2: steps 2, 10. Jawab 6.

**Kyun ye example?** Gcd 2 wala group wahi hai jo 6 tak ke 6 se coprime numbers hain.

### Brute force

Saare K steps ko ek ek gcd se check karo. K = 10^18 par ye naamumkin hai.

### Optimal

Step wide tab hai jab `gcd(n, k) ≤ n / m` (integer division). Ye gcd `n` ka koi divisor `g` hai. Aise `k`, `g·x` hain jahan `x ≤ K / g` aur `x`, `n / g` se coprime hai. `n` ke primes √n tak trial division se nikaalo, saare divisors banao, aur har allowed `g` ke liye `n / g` ke primes par inclusion exclusion se `x` gino. 10^12 tak ke number ke zyada se zyada 6720 divisors aur 11 alag primes hote hain, to kaam kam rehta hai.

## Code likho

Input padho, `countSteps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ring-desk-ping-enough-desks-run]]

Time complexity O(t · (√n + D · 2^w)), D divisors and w distinct primes of n hai aur extra space O(D) hai.

Aam galti: Euler phi ko `K / n` se scale karna, jo aakhri adhoora block chhod deta hai.

**gcd se group banao, phir gcd ko bahar nikaal kar coprimes gino.**
