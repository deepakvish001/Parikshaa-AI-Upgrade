## Samasya

**`k` multipliers ki ordered lists gino, har ek kam se kam 2, jinka product `N` ho.**

```text
Input   Output
2       4
12 2    2
10 2
```

12 yaani 2 · 2 · 3. Do dinon me pehla din 2, 3, 4 ya 6 le sakta hai aur doosra baaki, to 4 plans hain.

## Samasya samjho

- Dinon ka order maayne rakhta hai.
- Koi din khaali nahi ho sakta, to koi multiplier 1 nahi.
- Sirf `N` ke primes ke exponents maayne rakhte hain, primes khud nahi.

> **Note:** Khaali ho sakne wale din ginna aasaan hai. Us par rok baad me lagate hain.

## Hal tak pahuncho

### Example 1: do dinon me 8

`N = 8` yaani 2 ki teen copies. Khaali din allowed ho to do din 3 copies 4 tareekon se baantte hain: 0+3, 1+2, 2+1, 3+0. Sirf ek din use karne ka 1 tareeka hai, aur wo dono 2 dinon ke liye gina jaata hai. To jawab 4 - 2 = 2 hai, plans 2 phir 4 aur 4 phir 2.

**Kyun ye example?** Ek hi prime se baantna saaf dikhta hai.

### Brute force

Har din har divisor try karo. Plans arbon me ho sakte hain, to unhe chalna bahut slow hai.

### Optimal

`N` ko square root tak trial division se factorise karo. Agar din 1 se multiply kar sakta hai, to exponent `e` wala prime `j` dinon me `C(e + j - 1, e)` tareekon se batta hai, aur alag primes independent hain. Is product ko `f(j)` kaho. Humein saare `k` din bhare chahiye. Inclusion exclusion se wo `j` din chuno jo zabardasti khaali nahi, `C(k, j)` tareekon se, aur `f(j)` ko sign `(-1)^(k - j)` do. In terms ko modulo 1000000007 jodo.

## Code likho

Input padho, `coursePlans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:medicine-course-daily-growth-run]]

Time complexity O(q · (√N + k · (log N))) hai aur extra space O(k²) hai.

Aam galti: sirf ek khaali din wale plans ghatana. Tab do khaali din wale do baar hat jaate hain.

**Pehle khul kar gino, phir inclusion exclusion se khaali hisse rok do.**
