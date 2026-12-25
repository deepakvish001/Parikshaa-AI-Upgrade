## Samasya

**Har result ko uske event ke best ke hisaab se score do, race mein best matlab sabse chhota, aur champion chuno.**

```text
Input       Output
1           833 1000
3 2         1000 800
1 0         0 500
12000 500   1833 1800 500
10000 400   0
0 250
```

Race column ke times `12000 10000 0` hain, to best `10000` hai. Jump column ka best `500` hai. Totals `1833`, `1800` aur `500` hain.

## Samasya samjho

- `0` matlab koi result nahi: use race minimum se bahar rakhna hai aur uske points `0` hain.
- Points poore numbers hain, neeche ki taraf round.

> **Note:** `initial` isliye chahiye kyunki bina kisi value ke `minimum` ka apna koi answer nahi.

## Hal tak pahuncho

### Example 1: dono tarah ka ek event

Times `0 40 50` wali race ka best `40` hai: points `0`, `1000` aur `800`. Marks `20 0 10` wale throw ka best `20` hai: points `1000`, `0` aur `500`. Totals `1000`, `1000` aur `1300` hain, to athlete 2 jeetta hai.

**Kyun ye example?** wahi formula ulta karke dono tarah ke events sambhal leta hai.

### Brute force

Har event ka best nikaalne ko loop, har cell ko score dene ko loop, phir athletes ko (total, wins) se compare. Sahi hai, par har cell par ek Python step.

### Optimal

`axis=0` wale `np.maximum.reduce` aur `np.minimum.reduce` har event ki ek value dete hain; `where` minimum se zeros hata deta hai. `np.where(is_race, ...)` `(e,)` flags ko `(a, e)` table par broadcast karke har fraction ka upar aur neeche chunta hai. `np.floor_divide` zeros wale array mein sirf wahan likhta hai jahan mark `0` se upar hai, to zero se kabhi divide nahi hota. Champion ke liye `total * (e + 1) + wins` pehle total aur phir wins se order karta hai, aur `argmax` sabse chhota number rakhta hai.

## Code likho

Input padho, `meet_points` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(a * e) hai aur extra space O(a * e) hai.

Aam galti: race minimum saare marks par lena, jisse `0` best time ban jaata hai.

**Jis axis ko hatana hai us par reduce karo, phir broadcasting ko result wapas phailane do.**
