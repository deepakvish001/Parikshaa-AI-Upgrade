## Samasya

**l se r tak un numbers ke cubes jodo jo d ke multiple nahi hain.**

```text
Input    Output
4        532
3 7 3    152
2 6 2    1800
5 9 5    2413
4 10 4
```

Pehle sawaal me stall 3 aur 6 band hain. Khule stall 4, 5 aur 7 me 64, 125 aur 343 mithai hain, kul 532.

## Samasya samjho

- Stall `k` par `k*k*k` mithai hai.
- Stall tab band hai jab `k`, `d` se poora kat jaye.
- `l` aur `r` dono shamil hain.

> **Note:** Sabse bada total karib 2.5 * 10^15 hai, to 64-bit numbers lo.

## Hal tak pahuncho

### Example 1: har teesra stall band

l = 2, r = 8, d = 3 lo. 1 se 8 tak saare cubes 36 * 36 = 1296 dete hain. Band stall 3 aur 6 hain: 27 * (1 + 8) = 243. To 8 tak khula sum 1053 hai. 2 se neeche khula sum 1 hai. Jawab 1052.

**Kyun ye example?** Isme dikhta hai ki band sum d^3 guna ek chhote cubes ke sum ke roop me nikalta hai.

### Brute force

l se r tak loop chalakar khule cubes jodo. 10^5 sawaal aur har ek me 10^4 stalls, to karib 10^9 steps.

### Optimal

Pehle x cubes ka sum C(x) = (x(x+1)/2)^2 likho. x tak band stalls d, 2d, ..., d*(x//d) hain. Har cube (d*i)^3 barabar d^3 * i^3 hai, to unka sum d^3 * C(x//d) hai. Ise C(x) se ghatao to x tak khula sum mil jaata hai. Range hai r tak khula sum minus l-1 tak khula sum. Har sawaal me kuch hi operations.

## Code likho

Input padho, `openSweets` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-open-stalls-cube-boxes-run]]

Time complexity O(t) hai aur extra space O(1) hai.

Aam galti: l tak ka sum ghatana, jisse stall l hi chala jaata hai. Aur `d*d*d` 2^31 paar kar sakta hai.

**d ke multiples, numbers 1, 2, 3 ka d guna hain, to unki power se d bahar nikal jaata hai.**
