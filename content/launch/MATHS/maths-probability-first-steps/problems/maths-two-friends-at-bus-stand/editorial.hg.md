## Samasya

**Random arrival wale do logon ke bus stand par saath hone ka chance exact fraction me nikalo.**

```text
Input         Output
2             11 36
60 60 10 10   3 8
10 10 5 0
```

Case 1 me har kharab triangle ki side 50 hai, to accha area 3600 me se 3600 − 2500 = 1100 hai.

## Samasya samjho

- Dono arrival times ka joda `P × Q` size ke rectangle ka ek point hai.
- Saare points barabar likely hain, to probability area bata `P · Q` hai.
- Wo nahi milte agar `y − x > a` ya `x − y > b`, jahan `x` Ravi ka aur `y` Meena ka time hai.

> **Note:** Time sirf poore minute nahi hai, isliye minute ke jode ginna alag aur galat jawab deta hai.

## Hal tak pahuncho

### Example 1: ek chhoti window aur ek lambi

`P = 2`, `Q = 10`, `a = 1`, `b = 0` lo. Meena tab late hai jab `y > x + 1`: `h = 9`, area ka double 81 − 49 = 32. Ravi tab late hai jab `x > y`: `h = 2`, double 4. Total ka double 40 hai, to accha hissa 40 − 32 − 4 = 4, aur chance 1/10.

**Kyun ye example?** Yahan triangle rectangle se kaafi bahar nikalta hai, isliye kaatna zaroori hai.

### Brute force

Ravi ki window ko ek minute ki pattiyon me kaato aur har ek ka trapezoid jodo. Jawab exact hai, par 10^4 bade cases me lagbhag 10^10 steps lagte hain.

### Optimal

Kharab region corner par `h = Q − a` side wala right triangle hai. Agar `h > P` ho to `x = P` ke aage wala hissa `h − P` side ka chhota triangle hai, use hatao. To area ka double `max(0,h)² − max(0,h−P)²` hai. Ravi ke liye `h = P − b` aur width `Q` se yahi karo. Dono ko `2PQ` se ghatao, `2PQ` se divide karo aur gcd se chhota karo. Squares 10^12 tak jaate hain, to 64-bit numbers lo.

## Code likho

Input padho, `meetChance` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-two-friends-at-bus-stand-run]]

Time complexity O(t · log(P·Q)) hai aur extra space O(1) hai.

Aam galti: jab ek window dusri se kaafi chhoti ho tab triangle ko kaatna bhool jaana.

**Ek random time length hai; do random times area hain.**
