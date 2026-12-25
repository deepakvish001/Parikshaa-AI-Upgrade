## Samasya

**x se a·x mod m wale niyam ke alag chakkar gino.**

```text
Input   Output
2       3
7 2     2
12 2
```

7 kyaariyon me 2 se guna karne par chakkar {0}, {1,2,4} aur {3,6,5} milte hain. 12 kyaariyon me zyadatar kyaariyan {0} ya {4,8} me jaati hain, to 2 chakkar hain.

## Samasya samjho

- Har kyaari theek ek kyaari par le jaati hai, to har walk ek chakkar me khatam hoti hai.
- `a` ke primes `m` me bhi ho sakte hain, ya wo `0` ho sakta hai.
- `m` itna bada hai ki har kyaari par jaana mumkin nahi.

> **Note:** Jo kyaariyan sirf chakkar tak ke raaste me hain wo naya chakkar nahi banati.

## Hal tak pahuncho

### Example 1: 18 kyaariyan, a = 4

18 se prime 2 hatao, M = 9. Divisors 1, 3, 9 ke phi 1, 2, 6 hain aur 4 ka order 1, 1, 3 hai. To 1 + 2 + 2 = 5 chakkar hain.

**Kyun ye example?** Isme ek common prime hatana padta hai aur chakkar ki do alag lambaiyan hain.

### Brute force

Har kyaari se chalo aur dekhi hui kyaariyan mark karo. m steps lagte hain, ek bageeche me 10^12 tak.

### Optimal

m ko M·N likho jisme N me a ke primes hain. Modulo N me a^t 0 ban jaata hai, isliye chakkar wali kyaari modulo M ke remainder se tay hoti hai, jahan a invertible hai. Modulo M ke numbers ko d = M / gcd(x, M) se baanto: aise phi(d) numbers hain aur wo ord_d(a) lambai ke chakkaron me ghoomte hain. Modulo p ka order p - 1 ko chhota karke nikaalo, phir p^j ke liye p se tabhi guna karo jab zaroori ho. Product ka order lcm hota hai.

## Code likho

Input padho, `countRounds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:water-boy-rounds-in-garden-run]]

Time complexity O(sqrt(m) · w + D · log m), w small, D the number of divisors hai aur extra space O(D) hai.

Aam galti: gcd(m, a) se sirf ek baar bhaag dena, ya har power par bina check kiye order ko p se guna karna.

**a ke primes phenko, phir divisor-wise cycles gino.**
