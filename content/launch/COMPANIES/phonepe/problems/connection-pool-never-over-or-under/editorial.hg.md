## Samasya

**a takes aur b give-backs ke wo orders gino jinme busy ginti 0 aur cap ke beech rahe.**

```text
Input     Output
2 1 4 4   16
```

cap 2 aur ek busy me har do events beech se jaakar lautte hain, do tareekon se. Aise chaar jode 16 dete hain.

## Samasya samjho

- Busy ginti ek walk hai: T par plus ek, G par minus ek.
- Aakhri value hamesha s + a - b hoti hai, to wo range me honi chahiye.
- a T aur b G wale saare orders C(a+b, a) hain.

> **Note:** Walk ko -1 ya cap + 1 kabhi nahi chhoona.

## Hal tak pahuncho

### Example 1: ek chhota pool

cap 1 lo, kuch busy nahi, 2 takes aur 2 give-backs. Sirf T G T G safe hai, to jawab 1 hai. Saare orders 6 hain, aur unme se paanch pool se bahar jaate hain.

**Kyun ye example?** Size 1 ka pool dono deewaron ko zaroori bana deta hai, to ek baar reflect karna kaafi nahi.

### Brute force

Har busy ginti ke liye tareekon ki table, har event par update, karib events guna cap leti hai. Limits par ye lagbhag ek trillion steps hai.

### Optimal

Deewar chhoone wale path ko wahin se reflect karo, to wo ek mirrored end point wala path ban jaata hai. Dono deewarein chhoone wale paths do baar ghat jaate hain, to unhe wapas jodte hain, aur aise aage. Mirrored end points har 2 guna (cap + 2) par dohraate hain. Take steps ki ginti me ye P = cap + 2 ka step hai. x = a mod P wale binomials jodo aur x = b - s - 1 mod P wale ghatao. Dono me zyada se zyada (a + b) / P + 1 terms hain, aur factorials se har ek constant time me milta hai.

## Code likho

Input padho, `safeOrders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:connection-pool-never-over-or-run]]

Time complexity O(a + b) hai aur extra space O(a + b) hai.

Aam galti: har deewar ko sirf ek baar paar karne wale paths ghatana, to dono paar karne wale galat gine jaate hain.

**Do deewarein matlab badal-badal kar reflections, aur jawab ek chhota alternating sum hai.**
