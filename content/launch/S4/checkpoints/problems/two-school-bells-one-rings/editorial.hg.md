## Samasya

**Minute `t` tak wo minutes gino jinme do me se theek ek ghanti bajti hai.**

```text
Input    Output
8 5 80   22
```

Period 8 aur 5 aur `t` = 80 par pehli ghanti 10 baar aur doosri 16 baar bajti hai. Wo 40 aur 80 par milti hain, aur ye dono dono ginti me se hatne chahiye.

## Samasya samjho

- Minute tab gina jaata hai jab wo `a` ya `b` ka multiple ho, par dono ka nahi.
- `t` `10^12` tak ho sakta hai, isliye minute by minute nahi chal sakte.
- Koi minute na bane to jawab 0 hai.

> **Note:** Ghantiyan lcm ke multiples par milti hain, `a * b` ke multiples par nahi.

## Hal tak pahuncho

### Example 1: common factor wale periods

`a` = 6, `b` = 4 aur `t` = 24 lo. Pehli ghanti 4 baar aur doosri 6 baar bajti hai. lcm 12 hai, to wo 12 aur 24 par milti hain. Jawab 4 + 6 - 4 = 6, yaani minutes 4, 6, 8, 16, 18 aur 20.

**Kyun ye example?** Yahan `a * b` 24 hai aur lcm 12. Product use karne wala solution ek meeting chhod deta hai.

### Brute force

Minute 1 se `t` tak har minute do remainder check karo. `t` = `10^12` par ye bahut slow hai.

### Optimal

`t` tak `a` ke multiples `t // a` hain. `b` ke liye bhi yahi jodo. Common minute do baar juda, aur hume wo zero baar chahiye, to `t // lcm` do baar ghatao. lcm `a // gcd * b` hai; pehle divide karo taaki number chhota rahe. Phir bhi 64-bit type chahiye.

## Code likho

Input padho, `aloneMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-school-bells-one-rings-run]]

Time complexity O(log min(a, b)) hai aur extra space O(1) hai.

Aam galti: common minutes ko sirf ek baar ghatana. Usse kam se kam ek ghanti wale minutes ki ginti milti hai.

**"Theek ek" overlap ko do baar hatata hai, "kam se kam ek" ek baar.**
