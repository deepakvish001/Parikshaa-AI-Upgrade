## Samasya

**Ek gcd class ke saare vats me litre daalo aur prefix totals batao.**

```text
Input   Output
6 4     7
1 1 5   12
1 3 2
2 4
2 6
```

`N = 6` me class 1 vats 1 aur 5 hain, class 3 vat 3. Do pours ke baad vats 1 se 4 me 5 + 2 = 7, aur 1 se 6 me 12 hai.

## Samasya samjho

- Class un saare vats ki hai jinka `gcd(x, N)` same hai.
- Pour sirf ek class ko chhuta hai, `g` ke saare multiples ko nahi.
- Query pehle `r` vats puchti hai.

> **Note:** Rack me 10^12 vats ho sakte hain, to sirf `N` ke divisors store ho sakte hain.

## Hal tak pahuncho

### Example 1: 12 vats ka rack

`N = 12`, class 2 lo. `gcd(x, 12) = 2` wale vats 2 aur 10 hain. `g = 2`, `N/g = 6`, aur `r = 12` ke liye Mobius jod `floor(12/2) - floor(12/4) - floor(12/6) + floor(12/12) = 6 - 3 - 2 + 1 = 2` hai, jo sahi hai.

**Kyun ye example?** Formula ko use karne se pehle haath se check karta hai.

### Brute force

Saare `N` vats rakho aur ek ek update karo. `N` 10^12 ke paas ho to namumkin hai.

### Optimal

`gcd(x, N) = g` wale `x ≤ r` ki ginti `d`, `N/g` ke divisors par `mu(d) · floor(r / (g·d))` ka jod hai. To `v` ka pour weight `W[g·d]` me `v · mu(d)` jodta hai. Sirf squarefree `d` ka `mu(d) ≠ 0` hota hai, to zyada se zyada `2^11` jagah badalti hain. Query 6720 tak divisors par `W[h] · floor(r/h)` ka jod hai.

## Code likho

Input padho, `rackTotals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:round-vat-rack-pour-by-common-run]]

Time complexity O(sqrt(N) + q · D) hai aur extra space O(D) hai.

Aam galti: har query par har purane pour ka jod dobara nikaalna, ya guna se pehle quotient ko reduce karna bhoolna.

**Inclusion-exclusion ko stored weights me daal do, to updates aur queries dono saste rehte hain.**
