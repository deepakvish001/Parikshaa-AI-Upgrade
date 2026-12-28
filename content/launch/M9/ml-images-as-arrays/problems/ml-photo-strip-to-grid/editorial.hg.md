## Samasya

**Seedhi strip ko `(H, W, C)` shape ke photo array mein modo aur har channel ka mean nikalo.**

```text
Input                 Output
2                     1 2 3
1 2 6 0 1             150.000000 50.000000 20.000000
200 40 10 100 60 30   100 60 30
3 2 6 1 1             3 2 1
5 10 15 20 25 45      20.000000
                      20
```

Case 1 mein 2 pixels ke liye 6 numbers hain, yaani har pixel mein 3. Pixels (200, 40, 10) aur (100, 60, 30) hain, aur means 150, 50 aur 20.

## Samasya samjho

- Pehla index row hai, doosra column, teesra channel.
- `C` strip ki length ko pixels ki ginti se divide karne par milta hai.
- Yahan grey photo mein bhi teen axes hain; aakhri ki length 1 hai.

> **Note:** Kuch programs channels ko pehle rakhte hain, `(C, H, W)` ki tarah. Array ko chhoone se pehle hamesha poochho ki order kaunsa hai.

## Hal tak pahuncho

### Example 1: chhoti si grey photo

Strip 3, 9, 6, 2 mein 2 rows aur 1 column ho to har pixel ke 4 / 2 = 2 numbers hain. Pixels (3, 9) aur (6, 2) honge, means 4.5 aur 5.5. 2 rows aur 2 columns ho to isi strip mein ek channel hai: row 0 mein 3, 9 aur row 1 mein 6, 2, mean 5.

**Kyun ye example?** Isse dikhta hai ki numbers kabhi nahi hilte; sirf unhe ginne ka tareeka badalta hai.

### Brute force

Rows, columns aur channels par teen loops chalao aur har baar agla number lo. Ye sahi hai, par plain Python mein 200,000 steps ek NumPy call ke saamne dheeme hain.

### Optimal

Row r, column c ka channel k strip ki jagah (r · W + c) · C + k par hai. `reshape` bhi aise hi ginta hai, aakhri index sabse tez. Isliye ek reshape koi number hilaye bina photo de deta hai. Axes 0 aur 1 par mean lene se har channel ki ek value bachti hai.

## Code likho

Input padho, `strip_to_grid` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(HWC) hai aur extra space O(HWC) hai.

Aam galti: `(C, H, W)` ya `(W, H, C)` mein reshape kar dena. Dono bina error ke chalte hain, kyunki numbers ki ginti wahi hai, par photo bikhar jaati hai.

**Reshape tabhi sahi hai jab strip mein sabse tez badalne wala index aakhri ho.**
