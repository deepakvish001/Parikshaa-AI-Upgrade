## Samasya

**Roll se order me padhi ja sakne wali alag number lists gino jinke padosi kam se kam D alag hon.**

```text
Input     Output
4 2       11
3 1 3 5
```

11 lists ek-ek baar gini jaati hain, chahe 3 do jagah se liya ja sakta ho.

## Samasya samjho

- Strip roll ka order rakhti hai par numbers chhod sakti hai.
- Barabar lists ek baar ginti hain.
- D = 0 me har strip allowed hai.

> **Note:** Positions ke choice ginna alag aur bada number hai.

## Hal tak pahuncho

### Example 1: do values baari-baari

1 2 1 lo, D = 1. 1 ke baad strips: 1. 2 ke baad: 1, 2, 1 2. Agle 1 ke baad 1 par khatam group 1, 2 1, 1 2 1 ban jaata hai, jisme purana 1 bhi hai. Total 5.

**Kyun ye example?** Isse dikhta hai ki value ki purani ginti badalni hai.

### Brute force

Har alag strip ko set me rakho aur badhao. Har number par set double ho sakta hai, to 25 ke aas-paas numbers par fail ho jaata hai.

### Optimal

group[v] v par khatam hone wali alag strips ginta hai. v aane par group me akela v aur har wo strip jiske aakhri value aur v me kam se kam D ka fark ho, uske baad v. Isme group ki saari purani strips aa jaati hain, to assign karo. Chahiye wali strips total minus v - D aur v + D ke strictly beech wali values ke groups hain, Fenwick tree me ek range sum.

## Code likho

Input padho, `countStrips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:different-lottery-strips-with-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: group ko badalne ke bajaye usme jodna, ya D = 0 na sambhalna, jahan range khali hai.

**Alag subsequences ke liye har aakhri value ki ek ginti rakho aur overwrite karo.**
