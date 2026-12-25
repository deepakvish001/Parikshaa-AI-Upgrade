## Samasya

**Wo stretches gino jinme shuru karne wala maali haarta hai.**

```text
Input   Output
3 2 3   2
2 1 3
```

Times 2, 1, 3 hain aur ek baari 2 ya 3 minute ki hoti hai. Sirf beech wala akela tukda aur poori qatar losing hain.

## Samasya samjho

- Ek baari me sirf ek kinare se kaat-te hain.
- Ek baari ka time `p..q` me hona chahiye.
- Har `(l, r)` jodi alag game hai.

> **Note:** Jis stretch me koi allowed baari nahi, wo losing hai, aur khali stretch bhi.

## Hal tak pahuncho

### Example 1: do barabar tukde

2 aur 2 wale tukde lo aur p = q = 2. Akela tukda winning hai. Jodi me kisi bhi baari ke baad ek winning tukda bachta hai, to wo losing hai. Ginti 1 hai.

**Kyun ye example?** Isse dikhta hai ki baari hona jeet ki guarantee nahi.

### Brute force

Stretches chhote se bade tak solve karo aur dono kinaron se har cut try karo. Ye kareeb n³ steps hain, n = 1500 par billions.

### Optimal

Stretch lost hai jab koi baari lost stretch tak na pahunche. Times positive hain, to prefix sums badhte hain. `l..r` se right kinare ki baariyan right ends ki ek index range tak jaati hain, aur left kinare ki baariyan left ends ki ek range tak. Current left end ke liye lost stretches ka prefix count rakho, aur har right end ke liye chalta count. Left ends right se left lo aur right ends left se right. Range ke border ek hi disha me chalte hain, to har stretch constant time leti hai.

## Code likho

Input padho, `lostStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lawn-row-mow-from-ends-run]]

Time complexity O(n²) hai aur extra space O(n²) hai.

Aam galti: sirf sabse lamba ya sabse chhota cut try karna. Sahi cut range ke beech me ho sakta hai.

**Jab pahunchne wale states ek range banayen, to prefix count jeet ka test turant de deta hai.**
