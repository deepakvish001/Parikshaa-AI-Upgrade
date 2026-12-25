## Samasya

**Har group ke liye uske farms ke har pair ke raaste ki sabse patli width jodo.**

```text
Input     Output
5 3       7
1 2 5     2
2 3 2     0
2 4 8
4 5 3
3 3 4 5
2 1 3
1 2
```

Group 1 me 2 width wala track farm 3 ko farms 4 aur 5 se alag karta hai, to do pairs ko 2 milta hai. Pair 4 aur 5 ko 3 width wala track rokta hai, to sum 7 hai.

## Samasya samjho

- Ek pair ek hi baar ginta hai, do baar nahi.
- Pair ki value uske raaste ka minimum hai, sum nahi.
- Raaste ke junctions ka group me hona zaroori nahi.

> **Note:** `k` farms wale group me lagbhag `k²/2` pairs hote hain, jo `k` 30000 ho to dekhne ke liye bahut zyada hain.

## Hal tak pahuncho

### Example 1: ek patli gardan

Ek path par widths 9, 8, 1, 7 hain. Junctions 1, 2, 4 aur 5 par farms lo. Pair 1 aur 2 ko 9, pair 4 aur 5 ko 7, aur 1 width wale track ke paar wale chaaron pairs ko 1 milta hai. Sum 20 hai.

**Kyun ye example?** Ek patla track zyadatar pairs tay karta hai, isliye pairs ko track ke hisaab se ginna faayde ka hai.

### Brute force

Har farm se tree ghoomo aur sabse patli width rakho. Ek group me `k · n` steps.

### Optimal

Har width ke liye wo pairs gino jinhe wo rokti hai. Pehle tree chhota karo: farms entry time se sort karo aur har do padosiyon ka lowest common ancestor jodo. Is chhote tree ke har edge ko uske path ka minimum width do, binary lifting se. Ab edges ko chaude se patle tak sort karo aur ek ek karke disjoint set se jodo, har hisse me farms ki ginti rakhte hue. Jab `w` width wala edge `x` aur `y` farms wale hisson ko jodta hai, to theek `x · y` pairs judte hain, aur unke baaki edges kam se kam itne chaude the. To `w · x · y` jodo.

## Code likho

Input padho, `widthSums` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:trailer-width-total-over-farm-run]]

Time complexity O((n + Σk) log n) hai aur extra space O(n log n) hai.

Aam galti: har edge ko neeche ke farms guna upar ke farms se multiply karna. Wo raaston ki length ka sum hai, minimum ka nahi.

**Pairs par minimum ka matlab: edges bade se chhote tak jodo aur gino har ek kya jodta hai.**
