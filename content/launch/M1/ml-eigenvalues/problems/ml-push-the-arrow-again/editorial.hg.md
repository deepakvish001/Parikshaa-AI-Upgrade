## Samasya

**Ek sound ko `k` baar ek hi table se guzaaro, har round mein scale karke, aur aakhri shape aur aakhri growth do.**

```text
Input   Output
2       2.000000
2 2     1.000000 0.000000
1 2     2.000000
3 0     -1.000000
4 -2
1 3
-2
5
```

Taali 4, -2 scale hokar 1, -0.5 banti hai. Goonj (0, 3) aur scale ke baad (2, 0) hain, isliye aakhri growth 2 hai.

## Samasya samjho

- Loudness sabse bada size hai, isliye scale kabhi negative nahi hota.
- Table ka negative number har round mein sound ko ulta kar sakta hai; wo ulatna rehne do.
- Chup goonj par kaam turant khatam: 0 se kabhi divide mat karo.

> **Note:** Jab ek direction baaki sabse majboot ho, to shape usi par tik jaati hai. Ise power iteration kehte hain. Quarter turn kabhi nahi tikta.

## Hal tak pahuncho

### Example 1: do tones

Table ki rows 2, 1 aur 1, 2, taali (1, 0). Goonj (2, 1), growth 2, shape (1, 0.5). Goonj (2.5, 2), growth 2.5, shape (1, 0.8). Goonj (2.8, 2.6), growth 2.8. Shape (1, 1) ki taraf aur growth 3 ki taraf jaati hai.

**Kyun ye example?** Isme dono numbers apni aakhri value ki taraf jaate dikhte hain.

### Brute force

Exact whole numbers rakho aur ant mein ek baar scale karo. Numbers hazaaron digits ke ho jaate hain, isliye ye dheema hai.

### Optimal

Har round mein ek product, ek sabse bada size, ek division. Sound ko scale karne se goonj bhi utni hi scale hoti hai, isliye shape wahi hai jo bina scale ke milti. Table ki power kabhi mat banao: usme har baar poora table product lagta hai.

## Code likho

Input padho, `echo` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k n^2) hai aur extra space O(n) hai.

Aam galti: `w.max()` se divide karna. (-4, 1) ke liye wo 1 hai, aur sound badhti hi jaati hai.

**Guzaaro, naapo, scale karo, aur sabse majboot direction bachti hai.**
