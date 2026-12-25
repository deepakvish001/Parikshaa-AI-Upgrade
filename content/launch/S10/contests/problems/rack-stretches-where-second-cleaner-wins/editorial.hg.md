## Samasya

**Racks ke wo hisse gino jin par doosra player delete wala game jeetta hai.**

```text
Input       Output
5           2
5 3 7 2 6
3 3 5 4 4
```

Rack values 1, 3, 1, 2, 1 hain. Prefix xor 0, 1, 2, 3, 1, 0 hain, to do jodiyan barabar hain.

## Samasya samjho

- Ek chaal ek rack ko chhooti hai.
- Har rack ki apni limit hai.
- Bilal tab jeetta hai jab Asha ke paas koi jeetne wali chaal nahi.

> **Note:** Ek hisse par game chhote alag-alag games ka jod hai.

## Hal tak pahuncho

### Example 1: ek rack

k = 2 ho to 0, 3, 6 chalne wale ke liye haar hain: 1 ya 2 ki har chaal ka jawab dekar dono milakar 3 kiya jaata hai. To 7 files 7 mod 3 = 1 jaisi hain.

**Kyun ye example?** Isse dikhta hai ki limit plus one kyun aata hai.

### Brute force

Har rack ko definition se nikaalo aur saare hisse aazmao. Ye quadratic hai aur files `10^9` tak hain.

### Optimal

Ek rack ki game value `f mod (k+1)` hai. Kai racks ki value unki values ka xor hai, aur doosra player theek tab jeetta hai jab wo 0 ho. Hissa `l..r` ka xor 0 tab hai jab `l` se pehle ka prefix xor `r` wale prefix xor ke barabar ho. Row par ek baar chalo, har prefix value ki ginti rakho, aur har baar pichli ginti jodo. Jawab lagbhag `5·10^9` tak jaa sakta hai.

## Code likho

Input padho, `patientWins` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rack-stretches-where-second-cl-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Jawab ke liye 32 bit lena.

**Har pile ki game value, phir xor, phir barabar prefix gino.**
