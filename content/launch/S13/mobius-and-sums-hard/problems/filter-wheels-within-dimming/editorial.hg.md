## Samasya

**`k` strengths ke wo wheels gino jinka product `n` se zyada nahi, jahan ghumaye hue wheels same hain.**

```text
Input   Output
2 16    27
```

50 ordered pairs me se 4 me strengths barabar hain. Baaki 46 se 23 wheels bante hain, aur 23 + 4 = 27.

## Samasya samjho

- `k` `10^9` tak jaata hai, par `10^8` tak ke product me 1 se bade factors zyada se zyada 26 hain.
- Baaki saare slots me saaf glass hai.
- Koi turn wheel ko tabhi waise ka waisa rakhta hai jab wheel ek hi block ka repeat ho.

> **Note:** Sirf 1 se badi strengths aur unki jagah matter karti hai.

## Hal tak pahuncho

### Example 1: chaar slots, limit 16

`k = 4` aur `n = 16` lo. Saari rows: 204. 2 barabar blocks wali rows me block ka product 4 tak hai, jisse 8 milti hain. 4 barabar blocks wali rows me strength 1 ya 2 hai, jisse 2 milti hain, aur aise 2 turns hain. Sum 204 + 8 + 2 · 2 = 216 hai, aur 216 / 4 = 54.

**Kyun ye example?** Isse ek hi sum me teen alag limits dikhti hain: 16, 4 aur 2.

### Brute force

Saari rows banao aur unhe ghumao. Bade `k` par rows bahut zyada hain.

### Optimal

Turns par average lo. `t` barabar blocks ke liye `φ(t)` turns hain, aur block me `k / t` slots hain aur limit `n` ka whole `t`-th root hai. Agar `2^t > n` ho, to sirf saaf wheel bachta hai. Limit ke saath rows ginne ke liye 1 se bade factors ko non-decreasing order me lo. Naya factor jodne par placements free slots se guna hote hain, aur uske run ki length se divide. Pichhle factor se bade saare aakhri factors ki value ek hi hai, to unhe ek multiplication se jodo.

## Code likho

Input padho, `countWheels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:filter-wheels-within-dimming-run]]

Time complexity O(M(n) + √k), M(n) is the number of factor lists with room for a larger last factor hai aur extra space O(log n) hai.

Aam galti: floating root ko seedha kaat dena. 125 ka cube root 4 ban sakta hai.

**Repeat hone wala block product ki limit ko root bana deta hai.**
