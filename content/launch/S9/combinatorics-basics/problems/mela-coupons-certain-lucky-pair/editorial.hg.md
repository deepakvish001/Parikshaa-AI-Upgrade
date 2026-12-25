## Samasya

**Batao kitne coupons nikaalne par lucky jodi pakki hai, aur sabse bade feeke sets kitne hain.**

```text
Input   Output
20 9    12 8
```

`m = 9` par remainder `1` aur `2` ke `3` coupons hain, baaki har remainder ke `2`. Badi sides milakar `1 + 3 + 3 + 2 + 2 = 11` hota hai.

## Samasya samjho

- "Pakka" ka matlab hai ki sabse badkismat draw me bhi lucky jodi ho. Isliye sabse bada feeka set chahiye.
- Us size se ek zyada ka draw kabhi feeka nahi ho sakta.
- `m = 1` wale dabbe me har jodi lucky hai.

> **Note:** Dabbe me `10^18` tak coupons ho sakte hain, to unki list kabhi nahi banate. Group ke size `n // m` aur `n % m` se aate hain.

## Hal tak pahuncho

### Example 1: saat coupons aur m = 4

Coupons `1..7`, `m = 4`. Remainder `0` me `{4}` hai, remainder `2` me `{2, 6}`, aur dono se zyada se zyada ek coupon milta hai. Remainders `1` aur `3` me `{1, 5}` aur `{3, 7}` hain: ek poori side rakho, `2` coupons. Sabse bada feeka size `4` hai, to `5` nikaalo. Sets `1 · 2 · 2 = 4` hain.

**Kyun ye example?** Isme teeno tarah ke group hain: remainder zero, beech wala aur ek normal jodi.

### Brute force

Coupons ka har set jaancho. Ye `2^n` sets hain, `n = 40` ke paas hi namumkin.

### Optimal

Coupons `x` aur `y` lucky tab hain jab unke remainders ka sum `0` ya `m` ho. To groups ek doosre par asar nahi daalte: size judte hain aur choices guna hoti hain. Remainder `0` apne `n // m` coupons me se ek rakhne deta hai. `m` even ho to `m / 2` par bhi yahi hai. Jodi `r`, `m - r` apni poori badi side rakhti hai, kyunki sides milane par lucky jodi banti hai. Barabar aur non-empty sides par do choice hain. Pehla jawab size jod ek hai, ya `-1` jab size pehle hi `n` ho.

## Code likho

Input padho, `couponDraw` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mela-coupons-certain-lucky-pai-run]]

Time complexity O(m) hai aur extra space O(1) hai.

Aam galti: aisi jodi ko do choice dena jiski dono sides khaali hain, jo `m` ke `n` se bade hone par hota hai.

**Kuch zabardasti karwana ho, to use taalne wala sabse bada set dhoondho aur ek jodo.**
