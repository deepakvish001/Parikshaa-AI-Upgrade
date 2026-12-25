## Samasya

**n tak ke wo serials gino jinhe theek K primes ke square divide karte hain.**

```text
Input   Output
20 1    7
```

20 tak sirf 2 aur 3 ke squares aate hain. Unke multiples 4, 8, 12, 16, 20 aur 9, 18 hain, koi overlap nahi, to 7 serials par ek nishaan hai.

## Samasya samjho

- Prime ek hi baar gina jaata hai, power kitni bhi ho.
- K = 0 matlab wo serials jinme koi prime repeat nahi.
- 10^12 tak ke serial par zyada se zyada 7 nishaan hote hain.

> **Note:** Sirf 10^6 tak ke primes nishaan de sakte hain.

## Hal tak pahuncho

### Example 1: do nishaan ka overlap

n = 80 aur K = 1 lo. Primes 2, 3, 5, 7 akele 20 + 8 + 3 + 1 = 32 dete hain. 36 wala joda 2 deta hai (36 aur 72). Ye serials 32 me do do baar gine gaye aur inpar do nishaan hain, to 2 * 2 = 4 ghatao. Jawab 28 hai.

**Kyun ye example?** Ye factor 2 hi C(2, 1) hai.

### Brute force

Saare serials factorize karo. n = 10^12 par ye lagbhag 10^18 steps hain.

### Optimal

Squarefree m ke liye floor(n / m²) wo serials ginta hai jinme m ke saare primes square ke roop me hain. Inhe primes ki ginti w ke hisaab se S[w] me jodo. j nishaan wala serial S[w] me C(j, w) baar aata hai. Binomial inversion se theek K wale = (-1)^(w-K) C(w, K) S[w] ka sum. Sirf n ke square root tak ke m kaam ke hain.

## Code likho

Input padho, `countMarked` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:telegram-serials-with-exactly-run]]

Time complexity O(√n log log n) hai aur extra space O(√n) hai.

Aam galti: Sirf S[K] use karna, ya C(w, K) factor bhool jaana.

**Pehle "kam se kam ye" gino, phir "theek K" par invert karo.**
