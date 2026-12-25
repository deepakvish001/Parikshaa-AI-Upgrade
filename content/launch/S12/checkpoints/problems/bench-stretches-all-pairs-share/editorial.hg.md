## Samasya

**Wo blocks gino jisme har do codes ka 1 se bada common divisor ho.**

```text
Input          Output
5              9
6 10 15 7 14
```

6 10 15 7 14 me paanch seats par khatam hone wale sabse lambe friendly blocks ki lengths 1, 2, 3, 1 aur 2 hain, jinka sum 9 hai.

## Samasya samjho

- Shart har pair ki hai, poore block ke ek common divisor ki nahi.
- Code 1 kisi se baat nahi kar sakta.
- Akeli seats bhi ginti hain.

> **Note:** Jawab 2^31 se bada ho sakta hai, to 64 bits me rakho.

## Hal tak pahuncho

### Example 1: der se aaya ajnabi

4 6 9 lo. Window me 4, phir 4 aur 6. Code 9, 4 ke coprime hai, to seat 1 nikalti hai. Ab 6 aur 9 me 3 common hai. Lengths 1, 2 aur 2 hain, to jawab 5 hai.

**Kyun ye example?** Isse dikhta hai ki friendly window ko sirf naya member tod sakta hai.

### Brute force

Har block ke har pair ko gcd se check karo. Ye cubic hai.

### Optimal

Friendly block ke andar ka block bhi friendly hai, to left end kabhi peeche nahi jaata. c_r aane par left se sikodo jab tak window me uska koi coprime code ho. Aise codes ginne ke liye square-free d ka cnt[d] rakho: c_r ke divisors d par mu(d)·cnt[d] ka sum theek coprime codes ki ginti hai. Ek code ke zyada se zyada 64 square-free divisors hote hain.

## Code likho

Input padho, `friendlyStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bench-stretches-all-pairs-shar-run]]

Time complexity O(n · 64 + C log C) hai aur extra space O(C) hai.

Aam galti: Sirf window ka gcd rakhna, jo 6, 10, 15 ko reject kar deta hai.

**"Set me x ka koi coprime hai kya" ke liye Mobius function se gino.**
