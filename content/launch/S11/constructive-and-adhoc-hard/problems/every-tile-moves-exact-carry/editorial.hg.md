## Samasya

**Aisa permutation banao jisme har element di gayi disha me jaye aur kul distance theek S ho.**

```text
Input       Output
1           2 6 1 5 4 3
++-+-- 12
```

++-+-- ke liye 2 6 1 5 4 3 me 1+4+2+1+1+3 = 12 steps lagte hain.

## Samasya samjho

- `+` matlab `p_i > i`, `-` matlab `p_i < i`.
- Pehli tile sirf daayein ja sakti hai aur aakhri sirf baayein.
- `S` lagbhag `5·10^9` tak ja sakta hai.

> **Note:** Ek ek tile ka peecha karne ke bajaye har gap ko cross karne wali tiles gino.

## Hal tak pahuncho

### Example 1: chaar tiles

++-- aur S = 8 lo. S = 2·(f_1+f_2+f_3), to jod 4 hai. Zyada se zyada f = 1, 2, 1. To f = 1, 2, 1: tile 1 ek arc kholti hai aur jagah 1 baad me li jayegi, tile 2 bhi aise hi. Jagah 3 value 2 leti hai aur tile 2 ka arc band karti hai, jagah 4 value 1 leti hai aur tile 1 ka arc band karti hai. To p = 4 3 2 1, aur walk 3+1+1+3 = 8.

**Kyun ye example?** Ye sabse badi walk hai, jahan har gap jitna utha sakta hai utha raha hai.

### Brute force

Saare n! permutations try karo.

### Optimal

f_t gap t ko daayin taraf cross karne wali tiles gine; utni hi baayin taraf cross karti hain, to S = 2·Σf. `+` par f_t − f_(t−1) 0 ya 1 hai aur f_t ≥ 1. `-` par −1 ya 0 hai aur f_(t−1) ≥ 1. f aakhir me 0. Aisi har list do stacks se p ban jati hai: jagah ka intezaar karti tiles aur tile ka intezaar karti jagahein. Sabse unchi list min(ab tak ke `+`, baad ke `-`) hai. Sabse neechi sirf `-` aur uske baad wale `+` ke beech 0 hai, warna 1. Dono ke beech level L par clamp karna valid rehta hai. Sabse bada L lo jiska jod zyada na ho, phir zaroori utni free entries me 1 jodo, har ek ko tabhi jab uske dependency wale padosi badh chuke hon. To dono siron ke beech ka har even total banta hai.

## Code likho

Input padho, `carryTiles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:every-tile-moves-exact-carry-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: entries kisi bhi kram me badhana, ya bhoolna ki S even hona chahiye.

**Jab distances ka total poochha jaye, to har gap par crossings gino.**
