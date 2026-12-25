## Samasya

**n stall ke ghere me 1 se L tak ke wo steps gino jo kam se kam m alag stall par jaate hain.**

```text
Input    Output
12 8 4   5
```

12 stall me step k se 12 / gcd(12, k) stall aate hain. 8 tak, kam se kam 4 stall wale steps 1, 2, 3, 5 aur 7 hain.

## Samasya samjho

- Step `k` se `gcd(n, k)` ke multiples aate hain, yaani `n / gcd(n, k)` stall.
- Sirf `L` tak ke step chalte hain, to poora round cover nahi hota.
- `n` das lakh guna das lakh tak hai, par uske divisors zyada se zyada 6720 hain.

> **Note:** Ek jaise gcd wale saare steps ek jaise hain. To sawal bas har gcd group ka size hai.

## Hal tak pahuncho

### Example 1: atharah stall

18 stall aur 10 tak ke step lo. 10 tak har divisor ke multiples: 1 ke 10, 2 ke 5, 3 ke 3, 6 ka 1, 9 ka 1, 18 ke 0. Prime 2 aur phir prime 3 hatane par exact groups: gcd 1, 2, 3, 6, 9 ke liye 3, 4, 1, 1, 1. Ye groups jodne par 10 aata hai, har step ek baar.

**Kyun ye example?** Limit 10, 18 se chhoti hai, isliye poore round ka totient kaam nahi aata.

### Brute force

Har step ka gcd nikaalo. L das lakh guna das lakh ho sakta hai, bahut zyada.

### Optimal

Trial division se `n` ke factors aur saare divisors banao. Divisor `g` ke liye `L // g` steps ka gcd `g` ka multiple hai. Prime-prime chalo: har `g` ke liye badhte kram me, jahan `g·p` `n` ko divide kare, `g·p` wali value ghatao. Jo bacha wo theek gcd `g` wale steps hain. `n / g ≥ m` wale groups jodo.

## Code likho

Input padho, `goodSteps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fair-ring-stalls-cart-step-run]]

Time complexity O(√n + d · w), d is the number of divisors of n, w the number of its primes hai aur extra space O(d) hai.

Aam galti: poore round ka jawab lekar L par kaat dena. Achhe steps poore round me bikhre hote hain.

**Pehle multiples gino, phir ghata kar exact value nikaalo.**
