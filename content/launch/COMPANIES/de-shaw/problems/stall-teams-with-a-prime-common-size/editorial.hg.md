## Samasya

**Theek `k` sellers ki wo teams gino jinka greatest common divisor prime ho.**

```text
Input        Output
4 2          4
6 10 35 21
```

Primes 2, 3, 5 aur 7 me se har ek theek do numbers ko divide karta hai, to har ek se ek pair banta hai. Kisi pair ka size isse bada nahi, to jawab 4 hai.

## Samasya samjho

- `a[i]` seller `i` ke laddoo hain.
- Team ka common size uske numbers ka gcd hai.
- Sirf theek `k` sellers ki teams ginni hain.

> **Note:** Barabar numbers wale sellers bhi alag sellers hain, isliye choose me ye dekhte hain ki har value kitne sellers ke paas hai.

## Hal tak pahuncho

### Example 1: ek multiple jo prime nahi

`k = 2` aur numbers 3, 6, 9, 12 lo. 3 ke multiples chaaron hain, to 6 pairs. Size 6 me 6 aur 12 hain, ek pair, common size theek 6. Size 9 aur 12 me ek-ek seller hai. To exact(3) = 6 - 1 = 5, aur 3 prime hai, jawab 5.

**Kyun ye example?** Isse dikhta hai ki size 6 wala pair 3 ki ginti se hatana zaroori hai.

### Brute force

`k` sellers ki har team dekho. Ye itni zyada hain ki koi computer check nahi kar sakta.

### Optimal

Aisi teams ginna aasaan hai jinka har number `d` se divide ho: agar `c` sellers `d` ke multiple hain, to `C(c, k)`. Aisi team ka common size `d` ka koi multiple hota hai. Isliye `exact(d) = C(c, k) - exact(2d) - exact(3d) - ...`. Sabse badi value se 2 tak neeche aao, taaki bade size pehle taiyaar hon. Sieve batata hai kaunsa `d` prime hai, aur sirf unki ginti jodo. `C` ke liye factorials aur inverses modulo prime use karo. Multiples ke loops me karib `V log V` steps lagte hain.

## Code likho

Input padho, `primeTeams` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stall-teams-with-a-prime-commo-run]]

Time complexity O(n + V log V), V is the largest value hai aur extra space O(V) hai.

Aam galti: exact counts ke bajay multiples ka `C` ghatana. Tab teams kai baar hat jaati hain.

**Aasaan "d se divide" wale groups gino, phir bade size utaar do.**
