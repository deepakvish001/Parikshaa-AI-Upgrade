## Samasya

**Orders ko zyada se zyada `L` ke batches me aise kaato ki combo ka paisa minus rider ka kharcha sabse bada ho.**

```text
Input        Output
5 2 3 10 3   4
1 2 1 2 3
```

Batch (1,2,1) me kitchen 1 theek do baar hai. 3 ke batches me koi kaatna do combos nahi deta, to 10 minus do riders ka kharcha best hai.

## Samasya samjho

- Kitchen batch me tabhi ginta hai jab uske wahan theek `k` orders hon.
- Saare orders kisi batch me hone chahiye, chahe nuksaan ho.
- Batch ki lambai zyada se zyada `L` hai.

> **Note:** Batch badhne par uska score ghat bhi sakta hai, isliye lambe batch wala koi greedy niyam nahi chalta.

## Hal tak pahuncho

### Example 1: batch badhane se combo chala jaata hai

Kitchen 7 teen baar lo, `k = 2`, `R = 10` aur koi kharcha nahi. 3 ka ek batch kuch nahi kamata. 2 aur 1 me kaatne par 10 milte hain.

**Kyun ye example?** Extra order bonus hata deta hai, isliye update me ghatana bhi padta hai.

### Brute force

Har end ke liye aakhri batch ko left me `L` orders tak badhao aur gino. `L` jab `n` ke paas ho to ye karib 3 billion steps hain.

### Optimal

`best[i]` pehle `i` orders ka jawab maano. Segment tree me har cut `j` ke liye `best[j] + R * combos(j+1..i)` rakho. Kisi kitchen ka naya order sirf usi kitchen ko badalta hai. Uske `(k+1)`-ve aur `k`-ve latest orders ke beech ke cuts me ab theek `k` hain, to `R` jodo. Usse pehli range ke cuts me theek `k` the aur ab `k+1` hain, to `R` ghatao. Phir `best[i]` aakhri `L` cuts ka maximum minus `F` hai.

## Code likho

Input padho, `bestProfit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rider-batches-exact-kitchen-co-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: kitchen ke `k` paar karne par bonus hatana bhool jaana.

**Jab ek naya item score ko start points ki kuch ranges par hi badalta hai, to range-add aur range-max wala tree DP kar deta hai.**
