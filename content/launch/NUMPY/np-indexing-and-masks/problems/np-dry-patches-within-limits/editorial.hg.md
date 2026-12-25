## Samasya

**Grid ke ek rectangle ko range mein kaise laayein aur batayein ki kitne cells badle?**

```text
Input               Output
1                   2
2 3 1 2 2 3 30 60   40 30 50
40 10 50            45 60 55
45 70 55
```

Plot dono rows ke columns 2 aur 3 hain. Usme 10, 50, 70 aur 55 hain; sirf 10 aur 70 range 30 se 60 ke bahar hain, to do cells badalte hain.

## Samasya samjho

- Rows aur columns `1` se gine jaate hain aur dono ends plot mein hain.
- `lo` ya `hi` ke barabar wala cell pehle se theek hai aur gina nahi jaata.

> **Note:** function ko wahi array badalna hai jo use mila.

## Hal tak pahuncho

### Example 1: patla plot

Row `[2, 8, 5, 9]` lo, plot columns 2 se 4, `lo = 5` aur `hi = 8`. Plot hai `[8, 5, 9]`. Sirf 9 range ke bahar hai, to ek cell badalta hai. Row `[2, 8, 5, 8]` ban jaati hai; plot ke bahar wala 2 waisa hi rehta hai.

**Kyun ye example?** isme limits par baithi values hain aur plot ke bahar ek chhoti value.

### Brute force

Plot ki rows aur columns par do loops, chhote ke liye ek `if`, bade ke liye doosra, aur ek counter. Ye sahi hai; NumPy yahi kaam Python loops ke bina karta hai.

### Optimal

`field[r1 - 1:r2, c1 - 1:c2]` basic slice hai, isliye view hai: isme likhoge to `field` mein likhoge. Pehle mask `(plot < lo) | (plot > hi)` banao aur uske `True` cells gino; clip ke baad ye jaankari chali jaati hai. Phir `np.clip(plot, lo, hi, out=plot)` chalao, ya `plot[:] = np.clip(plot, lo, hi)` likho. Dono result usi memory mein daalte hain.

## Code likho

Input padho, `settle_plot` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(h * w) hai aur extra space O(h * w) hai.

Aam galti: `plot = np.clip(plot, lo, hi)` likhna, jo sirf naam ko naye array par le jaata hai aur field waisa hi rehta hai.

**View mein likhne se original badalta hai; view ka naam kahin aur jodne se kuch nahi badalta.**
