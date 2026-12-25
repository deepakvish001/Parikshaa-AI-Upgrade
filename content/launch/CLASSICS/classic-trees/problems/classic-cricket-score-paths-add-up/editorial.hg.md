## Samasya

**Tree ke wo downward paths gino jinki values ka jod k ho.**

```text
Input    Output
5 8      3
5 2 3
3 4 0
-2 0 5
0 0 0
5 0 0
```

Paths 1-2, 1-2-4 aur 1-3-5 ka jod 8 hai. Koi aur downward path 8 nahi banata, to jawab 3 hai.

## Samasya samjho

- Path sirf parent se child jaata hai, aur kam se kam ek node ka hota hai.
- Values negative ya zero ho sakti hain, to aage jaane ke baad bhi path match ho sakta hai.

> **Note:** Bahut si values zero hon to jawab bada ho sakta hai.

## Hal tak pahuncho

### Example 1: ek start se do match

Values 1, 2, -2 wali chain lo aur k = 1. Top totals 1, 3, 1 hain, aur start se pehle 0. Pehle node par hum 0 dhoondte hain: ek baar milta hai. Teesre node par phir 0 dhoondte hain: ek baar milta hai. Jawab 2 hai.

**Kyun ye example?** Beech ka zero-sum tukda do alag paths ko match karata hai, isliye check nahi, ginti karni padti hai.

### Brute force

Har node se top tak upar chalo, values jodo, aur jab total k ho to gino. 40000 nodes ki chain par ye karib 800 million steps hain.

### Optimal

`s` top se current node tak ka total hai. Yahan khatam hone wale path ka total k tab hota hai jab wo kisi aise ancestor ke theek baad shuru ho jiska top total `s - k` ho. Current path par har top total kitni baar aaya, uska map rakho, aur 0 ek baar pehle se daalo. `s - k` ki ginti jodo, `s` daalo, children dekho, phir `s` hata do. "leave" marker wala explicit stack bina gehre recursion ke O(n) me ye karta hai.

## Code likho

Input padho, `countPaths` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-cricket-score-paths-ad-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: node se nikalte waqt total na hatana, jisse do branches ke beech ke paths gin liye jaate hain.

**Path sum do prefix sums ka antar hai.**
