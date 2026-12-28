## Samasya

**Batao ki chadhte hue stamp ki chhapai kitni uneven hai, aur kaunse steps par wo bilkul even hoti.**

```text
Input         Output
2             2 2 10 2
1 3 2 4 1 2   1 2 6 2
1 2 1
1 3 2 4 1 2
1 1 1
```

1 2 1 aur step 2 par pixel ko ya to dono sire milte hain, 1 + 1, ya beech wala, 2. 1 1 1 par use 2 ya 1 milta hai, isliye dhaariyan aati hain.

## Samasya samjho

- Sirf andar ka hissa gina jaata hai; border par kuch stamps kam hote hain.
- `even` bina ant wali zameen aur stamp ke size tak ke har step ki baat karta hai.
- `spots` 32 bits se bada ho sakta hai.

> **Note:** Aam salah, ki stamp ka size step se divide ho, sirf barabar weights ke liye even shuruaat deti hai. Training use phir bhi uneven kar sakti hai.

## Hal tak pahuncho

### Example 1: ek row, stamp 1 2 2 1

Step 2 jagah 0 aur 2 ko jodta hai, 1 + 2 = 3, aur jagah 1 aur 3 ko, 2 + 1 = 3: even. Step 3 jagah 0 aur 3 ko jodta hai, 1 + 1 = 2; baaki 2 aur 2 dete hain: even. Step 4 se 1, 2, 2, 1 aata hai: uneven.

**Kyun ye example?** Size 4, 3 se divide nahi hota, phir bhi step 3 even hai.

### Brute force

Zameen chhaap do. Har taraf ek million stamps hon to ye mumkin nahi.

### Optimal

Ek pixel ko chhoone wali stamp jagahon ke row numbers ka modulo `sh` remainder ek hi hota hai, aur columns ka modulo `sw`. Isliye stamp ko `sh` by `sw` sums ki table mein fold karo. Gino ki andar ki pehli aur aakhri row aur column ke beech har remainder kitni baar aata hai; guna karne par pixels milte hain. Saare step pairs ke liye fold dohrao; har `a` ke liye rows ek baar fold karke kaam mein lo.

## Code likho

Input padho, `ink_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(kh^2 · kw^2) hai aur extra space O(kh · kw + sh · sw) hai.

Aam galti: Rows aur columns ko alag alag jaanchna. Tirche pattern ke row sums aur column sums barabar hote hain, phir bhi wo uneven hai.

**Overlap ka pattern step ke saath dohrata hai, isliye step se fold kiya hua stamp sab bata deta hai.**
