## Samasya

**Geeli tiles wale raaste par sabse chhota jeetne wala pehla move nikaalo, ya 0.**

```text
Input      Output
7 3        3
.#...#..
```

Tiles 1, 2 aur 3 ya to gate tak pahunchti hain ya geeli hain, to agli losing tile 4 hai, aur 7 me se 4 ghatao to 3.

## Samasya samjho

- `path[i]` batata hai ki marker tile `i` par ruk sakta hai ya nahi.
- Move paani ke upar se kood sakta hai, sirf girne wali tile maayne rakhti hai.
- Tile 0 sookhi aur losing hai, kyunki wahan se koi move nahi hai.

> **Note:** Geeli tile na winning hai na losing: us par koi khada hi nahi hota.

## Hal tak pahuncho

### Example 1: ek chhota raasta jisme ek geeli tile hai

k = 2 aur raasta `..#...` lo. Tile 0 losing hai. Tile 1 wahan pahunchti hai, to winning. Tile 2 geeli hai. Tile 3 gate se 3 aage hai, 2 se zyada, to losing. Tiles 4 aur 5 tile 3 tak jaati hain. 5 se player 2 tiles chalta hai.

**Kyun ye example?** Geeli tile doosri losing tile ko us jagah se hata deti hai jahan aam niyam n mod (k + 1) use rakhta.

### Brute force

Har sookhi tile ke liye 1 se k tak har move try karo aur girne wali tile dekho. Ye n guna k hai, sabse bade size par karib 2.5 guna 10^11.

### Optimal

Tile winning hai agar wo kisi losing tile par ja sake. Gate se aage badhte hue sabse paas wali losing tile wahi hai jo sabse aakhir me mili. To sookhi tile tabhi losing hai jab wo us aakhri tile se k se zyada aage ho. Ek variable kaafi hai. Aakhir me jeetne wala move sirf n se aakhri losing tile par ho sakta hai, agar wo k ke andar hai. Doosra kabhi nahi hota, kyunki do losing tiles hamesha k se zyada door hoti hain.

## Code likho

Input padho, `shortestWin` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:waterlogged-garden-path-walk-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: n mod (k + 1) laga dena, jo sirf poore sookhe raaste par sahi hai.

**Line wale game me aksar sirf aakhri losing position maayne rakhti hai.**
