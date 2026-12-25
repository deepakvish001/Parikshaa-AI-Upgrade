## Samasya

**Har order ke liye sabse chhota K batao jisse plots 1..K me kam se kam s gamle aayein.**

```text
Input   Output
6 2     3
5 16    7
```

Lambai x wale plot me gcd(6, x) gamle aate hain: 1, 2, 3, 2, 1, 6, 1. Totals 1, 3, 6, 8, 9, 15, 16 hain. 5 se kam nahi wala pehla total K = 3 par, aur 16 wala K = 7 par hai.

## Samasya samjho

- Dori shuruaat ke baad `gcd(n, x)` grid points se guzarti hai.
- Har order phir lambai 1 se shuru hota hai.
- `K` `10^15` tak ho sakta hai.

> **Note:** K badhne par total sirf badhta hai, isliye K ko search kar sakte hain.

## Hal tak pahuncho

### Example 1: chaudai 4

Chaudai 4 par plots me 1, 2, 1, 4, 1, 2, 1, 4 gamle aate hain. Divisors 1, 2, 4 hain jinke phi 1, 1, 2 hain. K = 8 par formula 1·8 + 1·4 + 2·2 = 16 deta hai, list ke jod ke barabar.

**Kyun ye example?** Haath se jodne layak chhota hai, aur isme prime do baar aata hai.

### Brute force

Ek-ek plot ka gcd(n, x) jodo. 10^15 gamlon ke order me karib 10^15 plots lag sakte hain.

### Optimal

Number g uske divisors d par phi(d) ka jod hota hai. gcd(n, x) ka divisor n aur x dono ko divide karta hai. Isliye total n ke divisors d par phi(d) guna K tak d ke multiples ki ginti floor(K / d) ka jod hai. n ke factorization se divisors aur unke phi banao. Phir K ko 1 aur s ke beech binary search karo, kyunki har plot me kam se kam ek gamla hai.

## Code likho

Input padho, `plotsNeeded` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:garden-strips-until-enough-pot-run]]

Time complexity O(sqrt(n) + q · D · log s), D is the number of divisors of n hai aur extra space O(D) hai.

Aam galti: `phi(d) · floor(K / d)` ki jagah `d · floor(K / d)` likhna, ya trial division ke baad bacha bada prime bhool jaana.

**gcd values ka jod divisors par chhota jod ban jaata hai, phi ke weight ke saath.**
