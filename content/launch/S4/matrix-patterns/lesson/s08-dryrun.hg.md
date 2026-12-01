Chalo spiral ko haath se chalaate hain. Shimla ke post office ka ek clerk 3 × 4 sheet se stamps phaadta hai, pehle bahar ki ring, clockwise. Stamps row by row 1 se 12 tak numbered hain:

```text
 1  2  3  4
 5  6  7  8
 9 10 11 12
```

Har row ek side aur uske theek baad ki boundaries dikhaati hai.

| kadam | side | leti hai | top | bottom | left | right |
|---|---|---|---|---|---|---|
| 0 | start | - | 0 | 2 | 0 | 3 |
| 1 | top row 0 | 1 2 3 4 | 1 | 2 | 0 | 3 |
| 2 | right col 3 | 8 12 | 1 | 2 | 0 | 2 |
| 3 | bottom row 2 | 11 10 9 | 1 | 1 | 0 | 2 |
| 4 | left col 0 | 5 | 1 | 1 | 1 | 2 |
| 5 | top row 1 | 6 7 | 2 | 1 | 1 | 2 |
| 6 | right col 2 | kuch nahi | 2 | 1 | 1 | 1 |
| 7 | bottom row | skip | 2 | 1 | 1 | 1 |
| 8 | left col 1 | kuch nahi | 2 | 1 | 2 | 1 |

Kadam 6 kuch nahi leta: rows `2` se `1` ek khaali range hai.

Kadam 7 par stop check kaam karta hai: `top = 2 > bottom = 1`, to koi row nahi bachi. Check ke bina loop row 1 ko dobara chalta, aur stamp 6 do baar nikalta.

Kadam 8 ke baad `left = 2 > right = 1`, aur `while` loop khatam hota hai. Output me 12 numbers hain, har stamp ek baar.

Player me path ab tak liye gaye stamps dikhata hai. Play dabane se pehle boundary columns dhak do aur khud bharo.
