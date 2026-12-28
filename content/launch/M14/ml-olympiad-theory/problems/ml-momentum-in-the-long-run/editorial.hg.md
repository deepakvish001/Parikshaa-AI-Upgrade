## Samasya

**Har momentum setting ka lambi daud ka rate do, sabse achhi ka naam do, aur wo rate do jisse itni memory wala koi rule behtar nahi ho sakta.**

```text
Input         Output
1             0.800000000 0.500000000 0.750000000
2 3           1 4 0.500000000
1 9
0 0.2 0
0 0.25 0.25
1 0.1 0.5
```

Curvatures 1 aur 9 ke square roots 1 aur 3 hain, isliye floor 2 / 4 = 0.5 hai, aur setting 1 wahan tak pahunchti hai.

## Samasya samjho

- Katora alag alag directions mein bant jaata hai; sabse dheemi direction rate tay karti hai.
- Pehle do points azaad hain, isliye har root sach mein dikh sakta hai.
- Double root ek factor `k` jodta hai, jo lambi daud ka rate nahi badalta.

> **Note:** Zyada momentum hamesha behtar nahi. Roots ke milne ke baad kind 0 ka size $\sqrt{\beta}$ hai, aur wo sirf badhta hai.

## Hal tak pahuncho

### Example 1: ek chapti direction

h = 1, step 0.16, kind 0 lo. Bina momentum rate 0.84 hai. Momentum 0.36 par equation z*z - 1.2z + 0.36 = 0 hai, double root 0.6. Momentum 0.64 par 1.48 ka square 4 * 0.64 se kam hai, isliye roots complex hain, size 0.8. Phir se dheema.

**Kyun ye example?** Isme do real roots milte dikhte hain, jo sabse achha pal hai, aur uske baad kya hota hai wo bhi.

### Brute force

Har setting aur curvature ke liye root equation solve karo, sabse bade size par 250 million baar, aur floor ko numerically dhoondo.

### Optimal

Dono roots ka size `r` se zyada nahi, ye theek tab hai jab $|a| \le r + b / r$ aur $b \le r^2$: ek triangle. Curvature badhne par rule ke points `(a, b)` seedhi line par chalte hain, isliye dono kinare ki curvatures andar hain to sab andar hain. Us line par $1 - a + b$ curvature guna $q + s$ hai. Triangle ke andar wo $(1 - r)^2$ aur $(1 + r)^2$ ke beech hai, isliye $\sqrt{H / h} \le (1 + r) / (1 - r)$. `r` ke liye solve karo; heavy ball use chhoo leta hai.

## Code likho

Input padho, `long_run` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + m) hai aur extra space O(m) hai.

Aam galti: Complex roots ka sirf real part padhna. Jhoolti direction ka size phir bhi $\sqrt{b}$ hai.

**"Rate r se converge" ko ek shape bana do, to ek seedhi line dono sawaalon ka jawab deti hai.**
