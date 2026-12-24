## Samasya

**Kam se kam m readings wale hisse gino jinka sabse bada aur sabse chhota zyada se zyada d alag ho.**

```text
Input       Output
5 2 2       3
4 5 7 3 4
```

`4 5` aur `5 7` ka farq 1 aur 2 hai. `7 3` ka 4. `3 4` ka 1. Koi bhi teen lagataar readings 2 ke andar nahi rehti.

## Samasya samjho

- Hissa lagataar hona chahiye.
- Dono niyam saath lagte hain.
- Ginti 5 billion tak ja sakti hai, to 64-bit lo.

> **Note:** Shaant hisse ka chhota hissa bhi shaant hai. Isliye left edge sirf aage badhta hai.

## Hal tak pahuncho

### Example 1: ek window jise chhota hona padta hai

Readings `6 6 7 9`, d = 1, m = 2. Doosre 6 par khatam hone wale 1. 7 par 2 (`6 7`, `6 6 7`). 9 par window sirf `9` reh jaati hai aur 0 judta hai. Total 3.

**Kyun ye example?** Teesra end ek saath do hisse jodta hai, jisse ends se ginne ki wajah dikhti hai.

### Brute force

Har start se badhao aur farq d paar ho to ruko. Steady readings par ye 5 billion steps hain.

### Optimal

Wo sabse chhota left edge rakho jiske liye window shaant hai. Ek queue me possible maximum ghatte order me, doosri me possible minimum badhte order me. Jab tak unke front ka farq d se zyada ho, left se chhota karo. Is end ke sahi starts `left` se `right - m + 1` tak hain.

## Code likho

Input padho, `calmStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:steady-heart-rate-stretches-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `m` wala niyam bhoolna, ya jawab `int` me rakhna.

**Right end se gino: har sahi start ek lagataar block banata hai.**
