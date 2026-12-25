## Samasya

**A se B tak ke din gino jinki row me theek X entries p se divide nahi hoti.**

```text
Input     Output
2         2
0 8 3 2   2
0 8 3 3
```

p = 3 me day 3 ko base 3 me 10 likhte hain, to ginti 2 · 1 = 2 hai. Day 1 bhi 2 deta hai. 8 tak aur koi din nahi.

## Samasya samjho

- Har sawaal ki apni range aur apna prime hai.
- `X` ek din ke gamlon ki ginti hai, dinon ki nahi.
- Jawab 32 bit se bahut bada ho sakta hai.

> **Note:** Digit rule se C(n, k) p ka multiple tab nahi hota jab k ka har base-p digit n ke us digit se bada na ho.

## Hal tak pahuncho

### Example 1: base 2 ka chhota calendar

p = 2, din 0 se 6 aur X = 4 lo. Bikhre gamle 1, 2, 2, 4, 2, 4, 4 hain. Din 3, 5 aur 6 me do 1-bits hain, to jawab 3 hai.

**Kyun ye example?** Ginti n ke digits par tikki hai, n kitna bada hai us par nahi.

### Brute force

Har row modulo p banao aur non-zero entries gino. 10^18 dinon tak ye namumkin hai.

### Optimal

n ke har digit d ke liye k ke digit ke d + 1 options hain, to day n par bikhre gamle (d + 1) ka product hain. Limit se chhote numbers gino jinka product X ho. Jo product abhi chahiye wo hamesha X ka divisor hai. free[L][v] un L-digit strings ki ginti hai jinka product v hai. Limit ke digits upar se chalo: har chhota digit c − 1 aazmao jahan c bache product ko divide kare, baaki ka free jodo, phir asli digit fix karo. Divide na ho to ruk jao. Jawab below(B + 1) − below(A) hai.

## Code likho

Input padho, `countDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:calendar-days-with-exact-lefto-run]]

Time complexity O(t · L · D · d), L is the number of base-p digits of B, D the divisors of X hai aur extra space O(L · D) hai.

Aam galti: asli digit zaroori product ko divide na kare tab bhi aage chalte rehna, jisse aisi prefix wali strings gin jaati hain jo X tak pahunch hi nahi sakti.

**Digits par product ki shart ho to states sirf X ke divisors hain.**
