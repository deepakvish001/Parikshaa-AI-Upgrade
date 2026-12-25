## Samasya

**Wo pigment sets gino jo koi bhi ek vat tootne ke baad bhi ban sakein.**

```text
Input     Output
2 4       2
1 1 2 3
```

`{1}` ke liye blend 1 ke do vats hain. `{2}` ke liye blend 2 ka ek hi vat hai. `{1, 2}` ke liye chaaron vats use ho sakte hain aur har pigment kam se kam do baar aata hai.

## Samasya samjho

- Order `T` theek wahi vats use kar sakta hai jinka mixture `T` ka subset ho.
- Sabko use karna hi best hai, to koi choice nahi bachti.
- Agar `T` ka koi pigment sirf ek usable vat me hai, to us vat ke tootne se order khatam.

> **Note:** Order theek tab safe hai jab `T` ka har pigment kam se kam do usable vats me ho.

## Hal tak pahuncho

### Example 1: teen overlapping vats

Do pigments ke saath blends 3, 1 aur 2 lo. `{1}` me sirf blend 1 fit hota hai, to safe nahi. `{2}` me sirf blend 2. `{1, 2}` me pigment 1 blends 3 aur 1 me hai, aur pigment 2 blends 3 aur 2 me, to order safe hai aur jawab 1 hai.

**Kyun ye example?** Isse dikhta hai ki koi set safe ho sakta hai jabki uske subsets safe nahi.

### Brute force

`2^k` sets me se har ek ke liye saare `n` vats dekho. Ye lagbhag 26 billion checks hain.

### Optimal

Har set ke liye `once` aur `twice` rakho: wo pigments jo fit hone wale kam se kam ek aur kam se kam do vats me hain. Shuruaat un vats se karo jo us set ke barabar hain. Phir ek ek bit jodo: bit `j` wala set bina bit wale set ko apne me leta hai. In do groups me koi vat common nahi hota, to merge hai `twice = t1 | t2 | (o1 & o2)` aur `once = o1 | o2`. `twice == T` wale sets gino.

## Code likho

Input padho, `safeOrders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:colour-orders-safe-when-vat-br-run]]

Time complexity O(n + k · 2^k) hai aur extra space O(2^k) hai.

Aam galti: sets ko bahar aur bits ko andar loop karna. Tab ek vat kai raaston se pahunchta hai aur do vats gina jaata hai.

**Sum over subsets har us merge ke saath chalta hai jo har item ko ek hi baar gine, sirf jod ke saath nahi.**
