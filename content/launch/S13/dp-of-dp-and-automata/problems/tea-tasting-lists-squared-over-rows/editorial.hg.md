## Samasya

**Alag lists ki ginti ka square saari `k^n` rows par jodo.**

```text
Input   Output
2 2     50
```

Rows ki 3, 4, 4 aur 3 lists hain, aur squares ka sum 50 hai.

## Samasya samjho

- Alag cups se aayi same list ek hi baar gini jaati hai.
- Khaali list bhi gini jaati hai.
- Har row ka `v` pehle square hota hai, phir judta hai.

> **Note:** `v`, `2^n` ki tarah badh sakta hai, to wo state nahi ban sakta.

## Hal tak pahuncho

### Example 1: row `A B A`

`f` 1 se shuru hota hai. `A`: `f = 2`, A ka last 1 hai. `B`: `f = 4`, B ka last 2 hai. `A`: `f = 2 · 4 - 1 = 7`, A ka last 4 hai. Saat lists hain: khaali, A, B, AB, BA, AA aur ABA.

**Kyun ye example?** Ghatane se wo lists hat jaati hain jo do baar gini gayi thi.

### Brute force

`k^n` rows 20 cups par bhi bahut zyada hain.

### Optimal

Cup `c`, `f` ko `2f - last[c]` banata hai aur `last[c]` ko `f`. Ye linear hai, to aisi do values ke products bhi linear tareeke se badalte hain, aur states ki jagah saari rows par unke sums rakh sakte hain. Kism ek jaisi hain, to chaar sums kaafi hain: `f·f`, `f·last[c]`, `last[c]·last[c]`, aur alag kism ke liye `last[c]·last[e]`. Ek cup 4 by 4 matrix hai jiski entries `k` se banti hain. Uski power `n` nikaalo.

## Code likho

Input padho, `pairsOfLists` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tea-tasting-lists-squared-over-run]]

Time complexity O(4^3 · log n) hai aur extra space O(1) hai.

Aam galti: chautha sum chhod dena. 4 cups hone tak isse koi fark nahi padta.

**Linear andar wale DP ke liye vectors nahi, products ke sums rakho.**
