## Samasya

**Grid ke har anchor ke kinare diye gaye kram mein likho, aur batao ki kaunse photo ke andar hain.**

```text
Input        Output
1            1.000000 1.000000 9.000000 9.000000 1
1 2 10 1 2   3.000000 -3.000000 7.000000 13.000000 0
8            11.000000 1.000000 19.000000 9.000000 1
1 4          13.000000 -3.000000 17.000000 13.000000 0
```

Scale 8 aur ratio 4 par width 8 / 2 = 4 aur height 8 * 2 = 16 hai. Beech (5, 5) ke aas paas ye y mein -3 se 13 tak jaata hai, jo 10 oonchi photo ke bahar hai.

## Samasya samjho

- Ratio shape badalta hai, area kabhi nahi.
- Column x ke saath jaata hai aur row y ke saath; square grid is gadbad ko chhupa deti hai.
- Anchors ki ginti `rows * cols * S * R` hai.

> **Note:** Kram chhoti baat lagti hai, par network ke jawab bhi isi kram mein aate hain. Dono alag hon to har prediction kisi aur ke anchor mein jud jaati hai.

## Hal tak pahuncho

### Example 1: buses ke liye ek cell

Stride 20, cell row 1, column 0 mein: beech (10, 30) hai. Scale 12 aur ratio 0.25: root 0.5 hai, isliye width 24 aur height 6. Kinare -2, 27, 22, 33 hain. Ye left mein bahar nikalta hai.

**Kyun ye example?** 1 se chhota ratio chauda box deta hai, aur area 24 * 6 = 144 ab bhi 12 ka square hai.

### Brute force

Ek ke andar ek chaar loops har anchor ko akele banate hain. Ye sahi hai, par asli network mein ek photo par ek lakh anchors hon to dheema hai.

### Optimal

`h = q * w` aur `w * h = s * s` se `w = s / sqrt(q)` milta hai. Shapes har cell mein wahi hain, isliye unhe ek baar 0, 0 ke aas paas banao. Beech ke points row by row banao. `(cells, 1, 4)` array mein `(1, shapes, 4)` array jodne se saare anchors milte hain, cell by cell, aur reshape ke baad sahi kram mein.

## Code likho

Input padho, `make_anchors` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rows * cols * S * R) hai aur extra space O(rows * cols * S * R) hai.

Aam galti: Beech nikalte samay aadha chhod dena. Tab saare anchors aadha cell upar aur left baithte hain.

**Shapes ek baar, beech ek baar, phir jod do.**
