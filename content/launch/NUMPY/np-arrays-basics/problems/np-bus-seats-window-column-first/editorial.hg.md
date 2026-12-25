## Samasya

**Row by row wali seat list ko column by column kaise likhein?**

```text
Input         Output
1             2 2
4 2           11 13
11 12 13 14   12 14
              11 13 12 14
```

Grid ki rows `11 12` aur `13 14` hain, to columns neeche padhne se 11 13 aur phir 12 14 milta hai.

## Samasya samjho

- Seedhi list wahi grid hai jo row ke baad row likhi gayi hai.
- `table` ki har row mein bus ka ek column hona chahiye.

> **Note:** same shape wale do arrays mein numbers same jagah hon, ye zaroori nahi.

## Hal tak pahuncho

### Example 1: nau seats

1 se 6 lo aur `w = 2`. `reshape(-1, 2)` rows `1 2`, `3 4`, `5 6` deta hai; 3 NumPy `-1` se khud nikalta hai. `.T` rows `1 3 5` aur `2 4 6` deta hai. `ravel` se 1 3 5 2 4 6.

**Kyun ye example?** yahan shortcut `reshape(2, -1)` `1 2 3` aur `4 5 6` deta hai, jo bus ka column nahi hai.

### Brute force

Har column `c` ke liye tickets `c`, `c + w`, `c + 2w` aur aage lo. Ye O(n) hai aur theek hai, par har row Python loop se banti hai.

### Optimal

`reshape` unhi numbers ko naya shape deta hai aur unke padhne ka order kabhi nahi badalta. Isliye `reshape(-1, w)` bus ko wapas banata hai, jahan `-1` matlab "jitni rows chahiye". `.T` transpose hai: row `r`, column `c` wala item row `c`, column `r` mein jaata hai. Phir `ravel` ghoomi hui grid ko row by row padhta hai. Inmein se koi step `seats` ko nahi badalta.

## Code likho

Input padho, `seat_columns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: transpose ki jagah `reshape(w, -1)` lagana. Print hua shape sahi dikhta hai, isliye bug chhup jaata hai.

**Reshape naye groups banata hai; transpose ghumata hai.**
