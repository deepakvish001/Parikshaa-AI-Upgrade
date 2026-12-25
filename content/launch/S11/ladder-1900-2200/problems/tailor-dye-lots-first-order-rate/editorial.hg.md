## Samasya

**Line ko zyada se zyada K orders ke lots me kaato taaki rangai ka bill sabse kam ho.**

```text
Input    Output
5 3 10   59
2 5
3 1
4 4
1 2
5 6
```

Order 2 ka rate sirf 1 hai, to wahan lot shuru hota hai aur order 3 saath jaata hai. Order 4 rate 2 par aakhri lot shuru karta hai.

## Samasya samjho

- Lot ka rate sirf uski pehli slip tay karti hai.
- Lot me zyada se zyada K orders, to purane start allowed nahi rehte.
- Fixed charge lambe lots ko faayda deta hai.

> **Note:** Rates kisi kram me nahi aate, aur sabse purana allowed start i ke saath badalta hai.

## Hal tak pahuncho

### Example 1: sasti slip ke baad mehengi

K = 2, F = 0 aur orders (1 m, rate 1), (5 m, rate 10), (5 m, rate 10) lo. Pehla lot orders 1 aur 2 ko 6 me leta hai. Order 3 50 deta hai. Total 56.

**Kyun ye example?** Sasta rate order 3 tak nahi pahunchta, kyunki wo lot ki limit ke bahar hai.

### Brute force

Lots kaatne ke 2^(n−1) tareeke try karo; seedha DP bhi n times K steps leta hai.

### Optimal

`P` chalte metres ho to `dp[i] = F + min(r[j+1] · P[i] + dp[j] − r[j+1] · P[j])`, j = i−K se i−1. Har j ek line hai. Lines ko j par segment tree me daalo; node ki saari lines aa jaayein to slope se sort karke lower envelope rakho. Window O(log n) nodes me bant-ti hai. P sirf badhta hai, to har node ka pointer aage hi jaata hai.

## Code likho

Input padho, `minDyeCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tailor-dye-lots-first-order-ra-run]]

Time complexity O(n log² n) hai aur extra space O(n log n) hai.

Aam galti: hull ke liye ek hi queue lagana, jise slopes kram me chahiye, ya purani lines hatana bhoolna.

**Lower envelope lines bhool nahi sakta, par envelopes ka tree sirf window ki lines se pooch sakta hai.**
