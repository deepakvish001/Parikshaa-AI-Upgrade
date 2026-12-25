## Samasya

**k donors ki saari teams par zaroori kits ki ginti ka square jodo, modulo 10^9 + 7.**

```text
Input   Output
6 1     8
```

Ek donor wali teams me sum bas ids 1 se 6 ke squares hain: 0, 1, 1, 1, 1 aur 4.

## Samasya samjho

- Kit ek prime hai, aur donor ko tab chahiye jab wo id ko divide kare.
- Team ko apne donors ki kits ka union chahiye.
- `c · c` zaroori kits ke ordered pairs ki ginti hai.

> **Note:** Kits ka average kaafi nahi, kyunki average ka square squares ke average ke barabar nahi hota.

## Hal tak pahuncho

### Example 1: primes ka ek pair

6 donors, 2 ki teams, aur kits 2 aur 3 lo. 2 ke multiple ke bina donors 1, 3, 5 hain. 3 ke bina 1, 2, 4, 5. Dono ke bina 1 aur 5. Kul teams 15 hain, to dono chahne wali teams 15 - 3 - 6 + 1 = 7.

**Kyun ye example?** Donor 6 dono lists me hai, isliye aakhri term 6 ke multiples leta hai.

### Brute force

Saari teams banakar primes nikaalna sahi hai, par teams bahut zyada hain.

### Optimal

Sums palto. Jawab un jodon (team, ordered kit pair) ki ginti hai jisme dono kits chahiye. Ek prime `p` ke `a = n / p` multiples hain, to use chahne wali teams `C(n,k) - C(n-a,k)` hain. Do primes ke liye `p` se chhooti aur `q` se chhooti teams hatao, phir dono se chhooti wapas jodo: `C(n,k) - C(n-a,k) - C(n-b,k) + C(n-a-b+c,k)`, jahan `c = n / (pq)`. Lagbhag 1229 primes hain, to saare pairs saste hain. Factorials se har binomial turant milta hai.

## Code likho

Input padho, `totalChecks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cross-checks-of-test-kits-over-run]]

Time complexity O(n + P^2), P = number of primes up to n hai aur extra space O(n) hai.

Aam galti: `a + b` donors ghatana aur `c` common multiples wapas na jodna.

**Kisi ginti ka square ordered pairs ki ginti hai.**
