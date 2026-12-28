## Samasya

**Tile tile karke diye gaye table ko oon ki list se multiply karo, sirf un tiles se jinmein kuch hai.**

```text
Input         Output
1             8.0000 -1.0000
2 2 2 3       16.0000 1.0000
2 1           20.0000 -4.0000
2 1
1 0
2 1
5 -1
0 0 plain 3
0 1 full
1
2
1 1 full
4
```

Pehli tile row mein 3 wali plain tile aur ek full tile hai, aur unke hisse judte hain. Doosri mein 4 wali ek full tile hai.

## Samasya samjho

- Heights `Y` ko kaatti hain, widths `X` ko.
- Ek tile row ki har tile `Y` ke usi tukde mein jodti hai.
- Empty tile row ki rows bhi jawab mein hoti hain.

> **Note:** Numbers ke product ka niyam, row guna column, tiles par bhi chalta hai, bas `M` aur `X` ke cuts aapas mein baithne chahiye.

## Hal tak pahuncho

### Example 1: do tiles ki ek row

Heights 2, widths 2 aur 1, ek plain tile 5 aur ek full tile jiski rows 1 aur 0 hain. `X` ki rows 1, 2, 3 hain. Plain tile (5, 10) deti hai, full tile (3, 0). `Y` (8, 10) hai.

**Kyun ye example?** Isme ek sasti tile aur ek full tile ek hi tukde mein judti hain.

### Brute force

`M` ko saare zeros ke saath likho aur multiply karo. 60000 rows aur columns par ye 3.6 billion numbers hain, lagbhag 29 GB.

### Optimal

Sizes ko ek baar jod kar jaan lo ki har tukda kahan shuru hota hai. `Y` ko zeros se shuru karo. Dictionary ki har tile ke liye `X` ka uska tukda padho, tile se, ya sirf `c` se, multiply karo aur result `Y` ke uske tukde mein jodo. Empty tiles ka koi kharch nahi.

## Code likho

Input padho, `carpet_times` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(F k + P k) hai aur extra space O(H k) hai.

Aam galti: Hisse ko `Y` mein jodne ki jagah likh dena. Row mein ek tile ho to sahi lagta hai, do hon to pehli kho jaati hai.

**Zeros kahan hain ye pata ho to kaam sirf wahan jaata hai jahan numbers hain.**
