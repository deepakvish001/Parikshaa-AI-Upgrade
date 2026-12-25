## Samasya

**Har padosi jodi ko kitni baar ghumana hai, ye chuno taaki kam se kam turns me har nishaan 0 ho jaye.**

```text
Input         Output
1             7 0 6 0 5 1
6 10
2 3 4 4 5 4
```

Ginti 7 0 6 0 5 1 se har screw nishaan 0 par aata hai. 39 turns wala jawab bhi chalta hai, par sabse achha nahi.

## Samasya samjho

- `m` ya zyada ginti kabhi kaam ki nahi, kyunki ek jodi ke `m` turns kuch nahi badalte.
- Turns ka kram matter nahi karta, sirf ginti.
- Screw `i` ko jodi `i−1` aur jodi `i` chhooti hain.

> **Note:** Jod lagbhag `6·10^13` tak ja sakta hai, to sum ko 64 bits chahiye.

## Hal tak pahuncho

### Example 1: chaar dials

4 screws lo, m = 10, nishaan 7 5 3 5. Zaroori turns 3 5 7 5 hain. Jodi 4 ko t baar ghumayein to jodi 1 ko 3 − t, jodi 2 ko 2 + t, jodi 3 ko 5 − t milta hai, aur aakhri screw phir t deta hai. t = 0 par jod 10 hai.

**Kyun ye example?** Isse dikhta hai ki ek chunav baaki sab tay karta hai, aur is even ring me aakhri equation apne aap sahi hai.

### Brute force

Har jodi ki har ginti try karo. Ye m^n chunav hain.

### Optimal

Jodi n ki ginti `t` maano. Ghoomte hue ginti `i` baari baari se `c_i − t` ya `c_i + t` hoti hai. Odd n me band karne wali equation `2t = c_n` mod m hai, zyada se zyada do roots. Even n me ye `c_n = 0` hai, aur har t chalta hai. Tab plus aur minus terms barabar hain, to jod seedha rehta hai, sirf wrap par badalta hai: minus term wrap ho to m upar, plus term wrap ho to m neeche. Sabse achha t ya to 0 hai ya koi neeche wali chhalaang. Dono lists sort karke do pointers se gino.

## Code likho

Input padho, `screwTurns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ring-clamp-screws-zero-marks-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: t = 0 rakh lena, ya m even hone par doosra root bhool jaana.

**Ring ki equations me aksar ek number free hota hai, aur kharcha uski kuch hi values par badalta hai.**
