## Samasya

**Har rule accept ya refuse karo, coin ka code majboori se fix ho to batao, aur codes ke saare valid choices gino.**

```text
Input       Output
4 7 7       1
1 1 2 2 1   1
1 2 3 3 0   -1
2 3         1
1 1 3 1 0   5
2 3         0
1 3 1 1 1   -1
2 4         7
```

Coin 1 ko `x` maano to coin 3 `3(2x + 1) = 6x + 3` hai. Coin 3 aur coin 1 barabar wala rule modulo 7 me `5x + 3 = 0` deta hai, to `x = 5`.

## Samasya samjho

- Har rule ulta bhi chal sakta hai, kyunki `r` zero nahi aur `p` prime hai.
- Loop ka matlab hamesha takraav nahi: wo codes fix bhi kar sakta hai.
- Jo group fix nahi hai wo ginti ko `p` se multiply karta hai.

> **Note:** Refuse hua rule na links badalta hai na koi fixed value.

## Hal tak pahuncho

### Example 1: ek coin aur khud

`p = 11` lo. Coin se usi coin ka rule `r = 3` aur `s = 1` ke saath kehta hai `x = 3x + 1`, to `2x = 10` aur `x = 5`. `r = 1` aur `s = 1` hota to wo `0 = 1` kehta aur refuse hota.

**Kyun ye example?** Akela ek rule bhi value fix kar sakta hai ya impossible ho sakta hai.

### Brute force

Codes ke saare `p^n` choices try karo. `p` billion ke paas ho to do coins bhi bahut hain.

### Optimal

Har coin ke liye parent se us tak ka map rakho, `x = A · x_parent + B`. Upar chalte hue compose karo: naya pair `(A · mul, A · add + B)` hai. Rule ke dono sire apne roots ke `A · X + B` ban jaate hain. Ek group me rule `k · X = c` hai: `k = 0` ho to tabhi sach jab `c = 0`, warna `X = c · k^(-1)`, jo pehle se fixed value se milna chahiye. Do groups ho to rule ko ek root ke liye doosre ke map ki tarah solve karo, dono fixed values check karo, chhota tree latkao, zaroorat ho to map ulta karo, aur fixed value upar le jao.

## Code likho

Input padho, `coinCodes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:secret-codes-under-changer-rul-run]]

Time complexity O(q (log n + log p)) hai aur extra space O(n) hai.

Aam galti: Maps ko ulte kram me compose karna. Sums ke ulat, `x -> rx + s` wale maps commute nahi karte.

**Prime modulo wali values me cycle ek equation hai: sirf check mat karo, use solve karo.**
