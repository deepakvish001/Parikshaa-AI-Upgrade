## Samasya

**Diyon ko row-dar-row likho, aur sirf odd ginti wali row ke baad palto.**

```text
Input                    Output
10                       1 3 2 5 4 7 6
1 2 3 4 -1 -1 5 6 -1 7
```

Mandir row me 1 diya hai, jo odd hai, to row 1 right se jalti hai: 3, 2. Row 1 aur 2 me 2 diye hain, to disha wahi rehti hai.

## Samasya samjho

- `-1` yaani us side gali nahi.
- Pehli row hamesha left se right jalti hai.
- Disha abhi khatam hui row tay karti hai, row number nahi.

> **Note:** Kisi row ki disha pehle ke saare row sizes par tiki hai, par ek flag sab yaad rakh leta hai.

## Hal tak pahuncho

### Example 1: ek, do aur teen size ki rows

`5 6 7 8 9 4` lo. Row 0 me 5, odd, to palto. Row 1 jali 7 6. Usme 2 diye, to disha ulti hi rahi. Row 2 jali 4 9 8. Jawab 5 7 6 4 9 8.

**Kyun ye example?** Beech me ek even row hai, jahan saada zigzag galat ho jaata hai.

### Brute force

Pehle saari rows jama karo. Har row ke liye gino ki pehle kitni rows odd size ki thi, aur ginti odd ho to ulat do. Sahi hai par wahi cheez baar-baar ginta hai.

### Optimal

Row-dar-row chalo. Backwards naam ka flag rakho. Flag on ho to abhi ki row aakhir se likho, warna shuru se. Uske baad row ka size odd ho to flag palto. Phir agli row left se right banao. Har diya ek baar likha jaata hai.

## Code likho

Input padho, `lampOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lamp-lighter-turns-after-odd-r-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: saade zigzag ki tarah har row ke baad palatna. Even row ke baad disha nahi badalni.

**Row number ke bajay rows ke beech ek chhota state le kar chalo.**
