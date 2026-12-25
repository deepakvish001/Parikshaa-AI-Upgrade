## Samasya

**Kis seedhi line ke readings se farak ke squares ka total sabse chhota hai?**

```text
Input   Output
1       3.00000000 0.00000000 0.00000000
3
0 0
1 3
2 6
```

Teeno readings ek line par hain, isliye wo bina kisi error ke baithti hai.

## Samasya samjho

- Readings bahut hain par unknowns sirf do.
- Farak usi hour par upar-neeche naapa jaata hai.
- Squares ki wajah se badi galti chhoti galti se bahut zyada ginti hai.

> **Note:** line ka kisi reading se guzarna zaroori nahi.

## Hal tak pahuncho

### Example 1: readings jo ek line mein nahi

Readings `(0, 2)`, `(2, 2)` aur `(4, 8)` lo. Mean hour 2 aur mean level 4 hai. Slope hai `(h - 2)(y - 4)` ka jod, yaani `4 + 0 + 8 = 12`, divide `(h - 2)²` ke jod `8` se. To slope `1.5` aur start `4 - 1.5·2 = 1`.

**Kyun ye example?** pehli do readings wali line flat hoti aur teesri se bahut door rehti.

### Brute force

Loops mein `h`, `y`, `h²` aur `h·y` ke jod nikaalo aur school formulas lagao. Ye sahi hai, par sirf seedhi line sambhalta hai.

### Optimal

Problem ko `X · [slope, start] ≈ litres` likho, jahan `X` ke ek column mein hours aur doosre mein ones hain. `np.linalg.lstsq(X, litres, rcond=None)` best do numbers deta hai, aur yahi call zyada columns ke liye bhi chalti hai. Total phir `np.sum((litres - X @ coef) ** 2)` hai.

## Code likho

Input padho, `best_line` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) per case hai aur extra space O(m) hai.

Aam galti: ones ka column bhool jaana, jo line ko zero se guzaarne par majboor karta hai.

**Unknowns se zyada equations matlab least squares, aur ones ka column line ko uska start deta hai.**
