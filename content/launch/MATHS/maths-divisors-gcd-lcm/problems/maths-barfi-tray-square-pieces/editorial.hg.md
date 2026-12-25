## Samasya

**a by b tray se kate square gino, aur aakhri square ki side batao.**

```text
Input   Output
58 24   8 2
```

58 by 24 se side 24 ke do square katte hain aur 10 by 24 bachta hai. Phir side 10 ke do, side 4 ke do aur side 2 ke do. Kul 8 square, aakhri side 2.

## Samasya samjho

- Har cut fit hone wala sabse bada square leta hai, to uski side tukde ki chhoti side hai.
- `a` aur `b` ka order jawab nahi badalta.
- Ginti 10^12 tak ja sakti hai.

> **Note:** Aakhri square ki side `a` aur `b` ka greatest common divisor hai: sabse bada number jo dono ko divide karta hai.

## Hal tak pahuncho

### Example 1: ek tray jise teen size chahiye

22 by 8 lo. Side 8 ke do square ke baad 6 by 8 bachta hai. Side 6 ka ek square, phir 6 by 2 bachta hai. Side 2 ke teen square ise khatam karte hain. To 6 square, aakhri side 2.

**Kyun ye example?** Har size ke square ki ginti badalti hai, aur wo ginti theek ek quotient hai.

### Brute force

Ek baar me ek square kaato. 10^12 by 1 ki tray ko 10^12 cut chahiye, jo bahut slow hai.

### Optimal

`a` by `b` tukde se halwai side `b` ke `a // b` square lagataar kaatta hai, aur `a % b` by `b` bachta hai. To quotient jodo aur `(b, a % b)` ke saath aage badho. Yahi Euclid ka algorithm hai. Ye fast isliye hai ki `a % b` hamesha `a` ke aadhe se chhota hota hai: `b` chhota ho to remainder `b` se kam hai; `b` aadhe se bada ho to remainder `a - b` hai. To har do round me number aadhe, yahan zyada se zyada karib 80 round. `a`, `b` se chhota ho to pehla round 0 jodkar dono ko badal deta hai.

## Code likho

Input padho, `cutTray` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-barfi-tray-square-pieces-run]]

Time complexity O(log min(a, b)) hai aur extra space O(1) hai.

Aam galti: chhoti side 1 hote hi ruk jaana, jabki wo square abhi kaatne baaki hain.

**Square kaatna Euclid hi hai: quotient square ginte hain, aakhri divisor gcd hai.**
