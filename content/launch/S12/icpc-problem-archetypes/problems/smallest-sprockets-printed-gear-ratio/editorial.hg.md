## Samasya

**Sabse chhote denominator wala fraction dhoondo jo round hokar chhapi value de.**

```text
Input   Output
1       3 7
43 2
```

0.43 ke liye range 0.425 se 0.435 hai. Do baar ulatne par range me 3 aata hai, aur wapas jodne par 3 / 7 milta hai.

## Samasya samjho

- Range `[(2x-1)/(2*10^d), (2x+1)/(2*10^d))` hai.
- Sabse chhote `q` ke saath `p` bhi sabse chhota aata hai.
- Products ko dhyan se check karo to saare numbers lagbhag `4 * 10^18` se neeche rehte hain.

> **Note:** Aadha upar round hota hai, isliye neeche wala sira range me hai aur upar wala nahi.

## Hal tak pahuncho

### Example 1: ratio 3.14

3.14 lo, range 3.135 se 3.145. Koi poora number nahi. Dono siron ka floor 3 hai, to 3 hatao aur ulto: nayi range lagbhag 6.89 se upar aur 7.41 tak. Ab 7 fit hota hai, to y = 7 aur jawab 3 + 1/7 = 22/7.

**Kyun ye example?** Ek hi baar ulatna padta hai, to wapas jodna saaf dikhta hai.

### Brute force

Har `q` bari bari aazmao aur dekho koi `p` fit hota hai ya nahi. `d = 17` par jawab ka `q` crores me ho sakta hai, aur values 10^4 hain.

### Optimal

Range me poora number ho to sabse chhota wala jawab hai. Nahi ho to har number `f + 1/y` hai jisme `f` same hai, aur `y` ka chhota denominator poore ka chhota denominator deta hai. Isliye `f` ghatao, siron ke reciprocal lo, closed sira badlo, aur dohrao. Ye steps Euclidean algorithm jaise hain, to zyada se zyada lagbhag sau hote hain. Wapas `p, q = f*p + q, p` se jodo.

## Code likho

Input padho, `smallestGear` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smallest-sprockets-printed-gea-run]]

Time complexity O(log(10^d)) for each value hai aur extra space O(log(10^d)) hai.

Aam galti: range ulatne ke baad usi sire ko closed rakhna.

**Interval ka sabse saral fraction dono siron ka continued fraction saath saath chal kar milta hai.**
