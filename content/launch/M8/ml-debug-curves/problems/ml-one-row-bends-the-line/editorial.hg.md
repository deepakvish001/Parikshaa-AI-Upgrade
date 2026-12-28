## Samasya

**Us tool ko theek karo jo ek hi fit ke baad batata hai ki har training row hataane par validation loss exactly kitna badlega.**

```text
Input     Output
1         4.00000000 1
2 1 1 2   5.00000000 -3.00000000
0 0
2 4
2 1
```

Row 1 line ko validation row par 3 tak kheenchti hai. Uske bina 0 wali flat line asli 1 ke zyada kareeb hai.

## Samasya samjho

- Negative effect ka matlab hai ki row ke bina model behtar hai.
- Bias par penalty nahi hai, par row use bhi baaki weights ki tarah kheenchti hai.

> **Note:** Neeche jise `own` kaha hai wo row ka leverage hai: akeli row ke liye 1 ke kareeb, bheed mein 0 ke kareeb.

## Hal tak pahuncho

### Example 1: ek weight, koi bias nahi

Ek weight aur penalty 1, rows (1, 2) aur (2, 2). Fit 6 / 6 = 1 hai. Row 1 ka miss 2 - 2 = 0 hai, isliye use hataane se kuch nahi badalna chahiye: 2 / 2 = 1. Row 0 ka miss 1 aur khinchaav 1/6 hai. Bina dekhe uska miss 1.2 hai, aur weight 1.2/6 hil kar 0.8 hota hai. Naya fit 4 / 5 = 0.8 kehta hai.

**Kyun ye example?** Ye itna chhota hai ki closed form ko asli naye fit se mila sakte ho.

### Brute force

20,000 rows mein se har ek ke liye dobara fit karo. Har fit poori table padhta hai, isliye kaam rows ke square jaisa badhta hai.

### Optimal

Socho row i apni jagah rahe par uska y us model ka guess ho jisne use nahi dekha. Tab use jodne se kuch nahi badlega. Isliye poora fit sirf bina dekhe miss guna khinchaav se alag hai. Isse `miss / (1 - own)` milta hai. Weights ko itna hilao, aur naye validation misses ka poora square lo.

## Code likho

Input padho, `row_effects` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + m) · d^2 + n · m · d) hai aur extra space O(n · m) hai.

Aam galti: Sirf aadha theek karna. Seedhi line wala loss aur dekha hua miss, dono wahin dheele padte hain jahan row taakatvar hai.

**Jo row line ko modti hai, wo apna miss chhupa leti hai.**
