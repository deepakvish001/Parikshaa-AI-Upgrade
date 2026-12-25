## Samasya

**Har request ke liye sabse chhota signed turn print karo jo chahi seat ko gate par laaye.**

```text
Input          Output
8 5            3 4 2 -3 0
3 -1 9 -10 6
```

Chahi seats 3, 7, 1, 6 aur 6 hain. 3 se 7 dono taraf 4 steps hai, to tie forward jaata hai. 1 se 6 tak forward 5 steps hai par backward 3, isliye `-3` print hota hai.

## Samasya samjho

- `v` seat ko seat `0` se ginkar batata hai, gate wali seat se nahi.
- `v` negative ho sakta hai aur size me `10^18` tak.
- Wheel yaad rakhta hai ki wo kahan ruka tha.

> **Note:** `v` ko `n` se divide karne ka remainder wo hai jo poore chakkar hatane par bachta hai. Hume wo hamesha 0 se `n - 1` me chahiye. C, C++, Java aur JavaScript me `-7 % 5` ki value `-2` aati hai, `3` nahi, isliye `n` jodkar dobara remainder lo.

## Hal tak pahuncho

### Example 1: chhote wheel par ek negative request

6 seats lo aur request `-8`. 8 peeche ginna ek poora chakkar aur 2 hai, to seat 4 hai. Seat 0 se wahan forward 4 steps ya backward 2 steps. Print `-2`.

**Kyun ye example?** Request negative hai aur ek chakkar se badi bhi, to dono baatein ek saath lagti hain.

### Brute force

Ek ek seat chalkar pehle seat dhoondo, phir turn. `10^18` ke paas wale `v` par ye khatam nahi hota, jabki remainder wahi kaam ek step me karta hai.

### Optimal

Poore chakkar kuch nahi badalte, to seat `v` mod `n` hai, 0 se `n - 1` me. `d = (seat - current) mod n` lo, usi range me. Ye forward steps hain. Ek poora chakkar `n` steps ka hai, to backward `n - d` steps lagte hain. Agar `d > n - d` to jawab `d - n`, warna `d`. Barabari me `d` hi rehta hai, yaani forward.

## Code likho

Input padho, `wheelTurns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-giant-wheel-shortest-tur-run]]

Time complexity O(m) hai aur extra space O(m) hai.

Aam galti: negative numbers par `%` par bharosa karna, ya `10^18` ko floating number banana.

**Circle par remainder 0 se n - 1 me lo, phir dekho kaunsi taraf chhoti hai.**
