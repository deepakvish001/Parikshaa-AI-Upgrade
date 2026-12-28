## Samasya

**Har delivery ko uski dukaan ka wapsi ka rate do, jo sirf doosre folds se nikla ho.**

```text
Input         Output
1             0.666667 0.666667 0.555556 0.833333 0.166667 0.666667
6 1
1 1 1 2 2 5
1 0 1 0 1 0
0 0 1 1 0 1
```

Fold 0 mein dukaan 1 ki dono rows us dukaan ki bas ek aur row dekhti hain, jo wapas aayi thi, aur hissa 1/3 use kheench kar 0.666667 kar deta hai.

## Samasya samjho

- Ek hi dukaan ki do rows ke rate alag ho sakte hain, kyunki unke folds alag hain.
- Hissa $\mu$ bhi har fold ke liye badalta hai; usme bhi apna fold nahi hona chahiye.
- Na dikhi dukaan ke liye niyam tabhi chahiye jab `m` 0 ho; warna formula khud $\mu$ de deta hai.

> **Note:** Ek hi delivery wali dukaan socho. Khud ko ginne wala rate wahi jawab hai, aur model us par bharosa kar lega.

## Hal tak pahuncho

### Example 1: do folds mein ek dukaan

Dukaan ki fold 0 mein 4 rows mein 1 wapsi hai aur fold 1 mein 6 rows mein 3. Fold 0 ki row ke liye, $\mu = 0.2$ aur `m` = 4 ke saath: (3 + 0.8) / (6 + 4) = 0.38. Sab ginne par khichaav se pehle 4 / 10 = 0.4 aata.

**Kyun ye example?** Apna fold upar se bhi gaya aur neeche se bhi.

### Brute force

Har row ke liye saari rows par chalo. 50,000 rows par ye 2.5 billion steps hain.

### Optimal

`np.unique` se dukaanon ko chhote numbers do, phir `np.bincount` se har dukaan aur fold ke jode ki rows aur wapsi gino. Dukaan ka total minus cell hi fold ke bahar ka sab kuch hai. Column ke jod se $\mu$ bhi isi tarah milta hai. Har cell ka ek rate nikalo aur saari rows ke liye wahin se dekh lo.

## Code likho

Input padho, `fold_rates` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n + shops · folds) hai aur extra space O(n + shops · folds) hai.

Aam galti: Dukaan ke liye apna fold chhodna, par $\mu$ saari rows se lena. Tab fold ke jawab khichaav ke raaste wapas aa jaate hain.

**Total minus apna hissa, imaandaar rehne ka tez tareeka hai.**
