## Samasya

**Har room ke liye batao ki neeche ke kitne poore levels kholne se total sabse bada hoga, barabari me kam levels.**

```text
Input             Output
6                 11 3
1 1 2 2 3         7 2
-2 3 -4 5 -1 10   6 2
                  5 1
                  -1 1
                  10 1
```

Room 1 ke level totals -2, -1 aur 14 hain, to running totals -2, -3 aur 11. Best 11 hai, teen levels se.

## Samasya samjho

- Room `v` ka level `j` matlab `j` steps neeche ke saare rooms.
- `k` levels matlab level 0 se `k - 1` tak.
- Kharab level paar karna theek ho sakta hai agar neeche kuch accha ho.

> **Note:** Jawab level totals ki list ka best prefix hai, aur parent ki list children ki lists se banti hai.

## Hal tak pahuncho

### Example 1: alag lambai ki do branches

Value 1 wale room ki lambi branch ke level totals -3, 8 hain aur ek chhota child value 2 ka hai. Merged list 1, -1, 8 hai. Deep end se best sums 8, phir 7, phir 8. To total 8 hai, teen levels se.

**Kyun ye example?** Chhota child judne ke baad sirf pehli do entries badli. Sabse gehri waisi hi rahi.

### Brute force

Har room se level by level neeche jao. 45000 rooms ki line me ye lagbhag 10^9 steps hain.

### Optimal

Har room ke level totals ka array rakho, jo sabse lambe child ke saath share ho. Chhota child jodne ka kharcha sirf uski height hai, aur poore tree me ye kul `n` se zyada nahi. Har level ke liye wahan se neeche jaane wala best sum bhi rakho: level total plus agla best, agar wo positive hai. Upar ka badlaav neeche ki values nahi badal sakta, to sirf chhue gaye levels dobara nikalo aur phir room ka apna level jodo.

## Code likho

Input padho, `openLevels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:how-many-shelving-levels-to-op-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: total ghatane wale pehle level par ruk jaana, ya sirf aakhri child tak dobara nikalna.

**Best ko deep end se rakho, to upar ka badlaav sasta rehta hai.**
