## Samasya

**Har anant line ke liye convex polygon ke strictly left aur strictly right wale corners gino.**

```text
Input     Output
4 4       1 1
0 0       2 0
4 0       4 0
4 4       2 2
0 4
0 0 4 4
0 0 4 0
5 0 5 1
1 9 1 0
```

`(0,0)` se `(4,4)` wale diagonal ke liye khambhe `(4,0)` aur `(0,4)` alag taraf hain aur baaki do line par, to jawab `1 1`.

## Samasya samjho

- Raasta poori line hai, A se B tak ka tukda nahi.
- Left aur right A se B ki disha par nirbhar hain.
- Line par wala khambha kisi ginti me nahi.

> **Note:** `n` aur `q` dono bade hain, to ek raasta har khambhe ko nahi dekh sakta.

## Hal tak pahuncho

### Example 1: ek hexagon

Hexagon par ghoom kar ek raaste ke liye har khambhe ka cross product likho: −3, −1, 2, 5, 3, −2. Values 5 tak badhti hain phir ghatti hain. Positive ek block me 3 hain, negative baaki 3.

**Kyun ye example?** Ek chadhai aur ek utraai dikhna hi binary search ki chaabi hai.

### Brute force

Har raaste ke liye har khambhe ka cross product nikaalo: 300 million operations.

### Optimal

Anticlockwise kram me sides ki disha lagataar ghoomti hai. Sabse neeche wale khambhe ko pehla banao; tab sides angle se sorted hain. `cross(d, p)` sabse chhota us side ke shuru par hai jiski disha pehli baar `d` se pehle nahi, sabse bada `−d` wali par. Chhote se bade tak value ghatti nahi, doosri chain par badhti nahi. Har chain par zero se upar aur neeche wali values binary search karo aur jodo.

## Code likho

Input padho, `countSides` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stones-on-each-side-of-path-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: `right = n − left` lena, jo line wale khambhe bhi gin leta hai.

**Convex shape ek pahaad aur ek ghaati deti hai, aur dono taraf search ho sakta hai.**
