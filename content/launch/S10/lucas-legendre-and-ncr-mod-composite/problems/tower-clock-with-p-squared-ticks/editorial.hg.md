## Samasya

**C(n, k) modulo p² nikaalo aur use ghanta aur minute me print karo.**

```text
Input   Output
5 4     1 1
4 2     0 0
25 1    0 3
19 9    0 1
9 4
```

p = 5 me ek chakkar 25 minute ka hai. 92378 = 25 · 3695 + 3, to teesra sawaal ghanta 0 aur minute 3 dikhata hai.

## Samasya samjho

- Ek hi prime `p` saare sawaalon ke liye hai.
- Ghadi ki reading modulo `p²` ka remainder hai, jise `h·p + m` likha jaata hai.
- Reading 0 0 ka matlab `p²`, `C(n, k)` ko divide karta hai.

> **Note:** p² entries ki table karib 90 crore ki hogi, to wo ban nahi sakti.

## Hal tak pahuncho

### Example 1: ek poore block ke baad chhota block

p = 5 lo aur 6, 7 ka product: ye 1·5+1 aur 1·5+2 hain. Yahan r = 2, to r! = 2 aur H = 1 + 3 = 4 modulo 5. Rule deta hai 2 · (1 + 5 · 4) = 42, jo modulo 25 me 17 hai, aur 6 · 7 = 42 hi hai.

**Kyun ye example?** Isse dikhta hai correction kahan se aata hai: block number q = 1 farak daalta hai.

### Brute force

Number exact banao aur remainder lo. n 10^18 ke paas ho to number bahut lamba hai.

### Optimal

C(n, k) me p ki ginti v, n ke blocks ka jod minus k aur n-k ke blocks hai. v 2 ya zyada ho to jawab 0. n! se har p hatao: p ke multiples phir (n//p)! dete hain, aur baaki poore blocks aur ek chhota block hai. p se chhote j par (tp+j) ka product modulo p² (p-1)! hai, kyunki saare inverses ka jod modulo p me 0 hai. Chhota block r! · (1 + q·p·H) hai. r! aur H pehle se p tak bana lo, n//p par dohrao, phir teeno factorials ko inverse se jodo aur p^v se guna karo.

## Code likho

Input padho, `clockReadings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tower-clock-with-p-squared-tic-run]]

Time complexity O(p + t · log n) hai aur extra space O(p) hai.

Aam galti: chhote block ke liye sirf r! lena, jo modulo p me sahi hai par modulo p² me galat.

**Ek extra term, inverses ka sum, factorial ko modulo p se modulo p² tak le jaata hai.**
