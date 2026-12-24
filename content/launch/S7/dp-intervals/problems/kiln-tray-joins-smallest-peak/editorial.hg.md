## Samasya

**Sabse kam heat setting batao jisse saare block ek ban sakein.**

```text
Input     Output
3         40
2 3 4 5
```

Faces 2, 3, 4, 5 hain. Left joda jodne ka kharch 24 aur phir baaki ka 40, to peak 40. Right joda pehle jodne par 60 lagta hai, jo kharab hai. Jawab 40 hai.

## Samasya samjho

- Firing ko dono bahari faces aur saajha face chahiye.
- Judne ke baad saajha face gayab ho jaata hai.
- Setting din ki sabse badi ek firing ko cover karni chahiye.

> **Note:** Heat jodi nahi jaati. Sirf sabse badi matter karti hai.

## Hal tak pahuncho

### Example 1: chhota face ant tak rehna chahiye

Faces 5, 1, 6, 4 lo. Block 1 aur 2 jodne ko 5 × 1 × 6 = 30, phir 5 × 6 × 4 = 120. Pehle block 2 aur 3 jodne ko 1 × 6 × 4 = 24, phir 5 × 1 × 4 = 20. To setting 24 kaafi hai, kyunki chhota face 1 aakhri firing tak rehta hai.

**Kyun ye example?** Isse dikhta hai ki kram se sabse bada step kitna badal sakta hai.

### Brute force

Har mumkin agli firing baar baar aazmaao. Kram factorial ki tarah badhte hain, 300 blocks ke liye bahut zyada.

### Optimal

Faces `i` se `j` ke liye aakhri firing beech ke kisi face `k` ko use karti hai aur `p[i] × p[k] × p[j]` leti hai. Usse pehle dono taraf alag alag judti hain. Is chunav ka peak `dp[i][k]`, `dp[k][j]` aur us firing me sabse bada hai. Saare `k` par sabse chhota peak lo, chhote span se lambe ki taraf bharte hue.

## Code likho

Input padho, `lowestHeat` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kiln-tray-joins-smallest-peak-run]]

Time complexity O(n^3) hai aur extra space O(n^2) hai.

Aam galti: sabse kam total heat wala kram dhoondh kar uska sabse bada step print karna; dono lakshya alag kram pasand kar sakte hain.

**Wahi split sabse bade step ke liye bhi chalta hai: jod ki jagah maximum lo.**
