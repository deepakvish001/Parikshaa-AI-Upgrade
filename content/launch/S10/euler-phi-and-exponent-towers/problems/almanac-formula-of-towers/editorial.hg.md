## Samasya

**+, * aur ^ wale postfix formula ko modulo m evaluate karo.**

```text
Input           Output
1000 7          517
2 3 2 ^ ^ 5 +
```

3^2 = 9, phir 2^9 = 512, phir 512 + 5 = 517, aur 517 modulo 1000 517 hi hai.

## Samasya samjho

- `^` neeche wali value ko base aur upar wali ko exponent leta hai.
- Values exact aur bahut badi hain; sirf result chhota hota hai.
- Base me `m` ke primes ho sakte hain.

> **Note:** Chain m, phi(m), phi(phi(m)), ... karib 2 log m steps me 1 par pahunchti hai.

## Hal tak pahuncho

### Example 1: 2^(2^5) modulo 12

phi(12) = 4. Exponent 32 bada hai, to 32 mod 4 + 4 = 4 lo, aur 2^4 = 16 modulo 12 me 4 hai.

**Kyun ye example?** 2 aur 12 me common prime hai, to sirf phi se reduce karne par 2^0 = 1 aata, jo galat hai.

### Brute force

Har base ki powers current number modulo chalao aur asli period dhundo. Har power par m tak steps lagte hain.

### Optimal

Kam se kam log2(m) wale exponent x ke liye a^x ≡ a^(x mod phi(m) + phi(m)) modulo m. To modulo m ki power ko exponent sirf modulo phi(m) chahiye, use phi(phi(m)), aur aise aage. Stack par neeche se upar har value ko chain ke har link par modulo nikaalo, aur asli size 64 par capped rakho. Chhota size seedha exponent banta hai; bade ke liye agle link ka remainder plus wo link lo.

## Code likho

Input padho, `almanacValue` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:almanac-formula-of-towers-run]]

Time complexity O(n · L · log m), L is the length of the phi chain (about 30) hai aur extra space O(n · L) hai.

Aam galti: chhote exponent par bhi phi jodna, ya bade par jodna bhool jaana.

**Chain ke saare remainders saath le chalo, aur ek capped size.**
