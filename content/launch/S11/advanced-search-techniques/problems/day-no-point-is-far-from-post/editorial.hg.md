## Samasya

**Har stretch ke liye wo pehla din nikaalo jab uski apni khuli posts har point ko g ke andar cover karein.**

```text
Input    Output
3 3      3
5 1 9    1
0 10 2   -1
4 7 2
2 4 1
```

Din 3 ke baad posts 1, 5, 9 ke saath ends 1 aur gaps 4 hain, jo `[0, 10]` me reach 2 ke liye theek hai.

## Samasya samjho

- Us request ke liye sirf `l <= p <= r` wali posts ginti hain.
- Coverage saare real points ke liye hai, to `2g` ka gap theek hai aur `2g + 1` nahi.
- Jis stretch me koi post nahi, wo kabhi covered nahi.

> **Note:** Nayi post koi point uncover nahi karti, to din pehle "nahi" aur phir "haan" me bat jaate hain.

## Hal tak pahuncho

### Example 1: beech ka gap

`[0, 10]` ke andar posts 2 aur 9, `g = 3`. Ends 2 aur 1 hain, dono theek. Gap 7 hai, 6 se zyada, to point 5.5 door reh jaata hai.

**Kyun ye example?** Ends pass hote hain aur sirf padosiyon ka gap fail hota hai.

### Brute force

Har request ke liye posts din ba din kholo aur saare gaps check karo. 5000 aur 5000 par bahut slow.

### Optimal

Stretch tabhi covered hai jab andar ki pehli post `l` se `g` ke andar ho, aakhri `r` se `g` ke andar, aur koi do padosi `2g` se door na hon. Post positions ko sorted order me segment tree me rakho. Node pehli aur aakhri khuli post aur sabse bada gap rakhta hai; do children jodte waqt beech ka gap bhi dekho. Saari requests ka binary search saath chalao: har round posts din ba din kholta hai aur jinka middle din hai unse poochta hai.

## Code likho

Input padho, `coverDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:day-no-point-is-far-from-post-run]]

Time complexity O((m + q) log² m) hai aur extra space O(m + q) hai.

Aam galti: do tree blocks ke beech ka gap bhoolna, ya ends par `2g` lagana.

**Gaps sum ki tarah merge ho sakte hain, to segment tree "ye range kaafi ghani hai kya" bata sakta hai.**
