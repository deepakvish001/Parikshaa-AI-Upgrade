## Samasya

**Har level x ke liye wo total ek-chammach steps nikaalo jisse saare dabbo me x ho jaye.**

```text
Input     Output
4 4       10
7 2 9 4   14
5 2 8 7   12
          10
```

Level 5 ke liye dabbe 7, 2, 9 aur 4, yaani 2, 3, 4 aur 1 step door hain, to jawab 10 hai. Baaki har level bhi aise hi nikalta hai.

## Samasya samjho

- Ek step ek dabbe ko ek chammach badalta hai, to dabbe ka kharcha `|a[i] - x|` steps hai.
- Queries dabbo ko badalti nahi.
- Jawab queries ke order me aate hain.

> **Note:** Ek query ka jawab 4 × 10^13 ke aas paas ho sakta hai, to 64-bit type chahiye.

## Hal tak pahuncho

### Example 1: teen dabbe aur beech ka ek level

Dabbe 8, 1, 4 aur level 5 lo. Sorted me ye 1, 4, 8 hain, running totals 0, 1, 5, 13. Do dabbe 5 se bade nahi: unme 2 × 5 - 5 = 5 chammach chahiye. Ek dabba upar hai: usse 13 - 5 - 5 = 3 chammach nikalte hain. Total 8 hai.

**Kyun ye example?** Level dabbo ke beech padta hai, to dono groups khaali nahi aur dono formulas lagte hain.

### Brute force

Har query par har dabbe ki doori jodo. Sabse bure case me ye 40000 × 40000 = 1.6 billion additions hain, time limit ke liye bahut slow.

### Optimal

Doori `|a[i] - x|`, `x` tak ke dabbo ke liye `x - a[i]` hai, aur baaki ke liye `a[i] - x`. Sort karne ke baad pehla group shuru ke `k` dabbo ka block hai. Uska kharcha `x * k - pre[k]` hai. Doosre group ka `pre[n] - pre[k] - x * (n - k)`. `k` ko `x` se bade pehle dabbe ki binary search se nikaalo. Sort ek hi baar hota hai, aur uske baad har query sirf `n` ka logarithm leti hai.

## Code likho

Input padho, `levelSteps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-paint-tins-common-leve-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: `x * k` ko 32 bits me hone dena, ya search ko index `n` se pehle rok dena.

**Ek baar sort karo, running totals rakho, aur har block ek formula ban jata hai.**
