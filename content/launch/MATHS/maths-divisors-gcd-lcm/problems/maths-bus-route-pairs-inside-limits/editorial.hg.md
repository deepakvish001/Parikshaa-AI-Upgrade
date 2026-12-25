## Samasya

**`[lo, hi]` ke andar gcd `g` aur lcm `l` wale pairs gino, aur sabse chhota antar batao.**

```text
Input        Output
3 180 1 50   2 21
```

60 ke coprime splits (3, 180), (9, 60), (12, 45), (15, 36) dete hain; 50 ke andar do hain.

## Samasya samjho

- Dono gaps limits ke andar hone chahiye, sirf ek nahi.
- Pair aur uska ulta ek hi pair hai, kyunki `a ≤ b`.
- Saari values 10^12 tak hain, to gaps par nahi, divisors par loop chalao.

> **Note:** Kisi bhi do numbers ke liye `gcd × lcm = a × b`, aur gcd, lcm ko divide karta hai.

## Hal tak pahuncho

### Example 1: g = 2 aur l = 24

l / g = 12. 12 ke splits 1·12, 2·6 aur 3·4 hain. 2·6 me common factor 2 hai, to wo hata do. Pairs (2, 24) aur (6, 8) hain.

**Kyun ye example?** Ek split theek lagta hai par gcd ko 4 bana deta.

### Brute force

Range ka har pair aazmao. 10^12 ki range me lagbhag 10^24 pairs.

### Optimal

`a = g·p` aur `b = g·q` likho. Tab gcd(a, b) = g theek tab jab gcd(p, q) = 1, aur lcm `g·p·q` hota hai, to `p·q = l/g`. p aur q me chhota wala l/g ke square root se bada nahi, lagbhag 10^6. Root tak har divisor p ke liye q = (l/g)/p lo, check karo ki coprime hain aur `g·p ≥ lo`, `g·q ≤ hi`. p badhne par antar ghatta hai, to aakhri mila pair sabse chhota antar deta hai.

## Code likho

Input padho, `routePairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-bus-route-pairs-inside-l-run]]

Time complexity O(√(l/g) · log(l/g)) hai aur extra space O(1) hai.

Aam galti: bhool jaana ki p aur q coprime hone chahiye.

**gcd bahar nikaalo, to lcm do coprime numbers ka product ban jaata hai.**
