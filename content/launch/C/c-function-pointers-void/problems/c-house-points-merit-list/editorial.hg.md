## Samasya

**Kaunsa comparator students ko points se bade se chhote, phir roll se sort karta hai, har int value ke liye?**

```text
Input   Output
3       9 80
4 50    2 65
9 80    4 50
2 65
```

80, 65 se bada hai aur 65, 50 se, isliye rolls 9, 2, 4 print hote hain.

## Samasya samjho

- `qsort` do elements ke address `const void *` ki tarah deta hai.
- Result ka sirf sign matter karta hai.
- Points `int` ki poori range lete hain, to do values ka fark lagbhag 4 billion ho sakta hai.

> **Note:** rolls alag hain, isliye order hamesha tay hai.

## Hal tak pahuncho

### Example 1: bahut door wale do totals

2000000000 ko -2000000000 se compare karo. Difference 4000000000 hai, jo kisi int mein nahi aata. `x->points > y->points` seedha true hai, to comparator -1 deta hai aur pehla student aage rehta hai.

**Kyun ye example?** subtraction theek yahin galat sign deta.

### Brute force

n baar bache hue students mein se sabse achha chuno. Saaf sahi hai, par n square steps lagte hain, 20000 students par lagbhag 400 million.

### Optimal

Har `const void *` ko `const struct Student *` banao. Points alag hain to pehle ke zyada hone par -1, warna 1 lautao. Barabar hain to `(x->roll > y->roll) - (x->roll < y->roll)`. Koi step overflow nahi ho sakta, aur `qsort` baaki kaam lagbhag n log n comparisons mein karta hai.

## Code likho

Input padho, `byPoints` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `y->points - x->points` lautana, ya bade difference ko wapas int mein cast karna.

**Values compare karo, subtract mat karo.**
