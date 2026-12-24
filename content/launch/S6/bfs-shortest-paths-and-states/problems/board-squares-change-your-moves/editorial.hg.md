## Samasya

**`S` se `T` tak sabse kam moves batao jab marked squares token ki chaal badalte hain.**

```text
Input   Output
3 3     2
SH.
...
..T
```

Seedha chalne par 4 moves lagte. H par pair rakhne se ghode ki chhalang milti hai, aur T ek chhalang door hai, to 2 moves.

## Samasya samjho

- Mark utarte hi lagta hai, aur use mana nahi kar sakte.
- Saada square purana style rakhta hai.
- T kisi bhi style me pahunch sakte ho.

> **Note:** Wahi square do baar kaam aa sakta hai, har style ke saath ek baar.

## Hal tak pahuncho

### Example 1: diagonal mark wali ek row

Rows `S..`, `.D.` aur `..T` lo. Pehle neeche, phir right D par. Ab tirchha chalte ho: neeche-right ek move se T. Kul 3 moves, jabki saade chalne me 4 lagte hain.

**Kyun ye example?** Mark ek move bachata hai, aur dikhata hai ki utarne ke baad ka style agli chaal tay karta hai.

### Brute force

Poore board par baar baar chalo jab tak koi number na ghate. Lambe corridor me 40000 squares ke hazaaron sweeps lagte hain.

### Optimal

(Square, style) ko ek node maano, to zyada se zyada 120000 nodes. Har node se uske style ke moves try karo. Naya style target square ka letter hai, ya mark na ho to purana. Har move ki cost 1 hai, to breadth-first search sabse kam moves deti hai.

## Code likho

Input padho, `fewestMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:board-squares-change-your-move-run]]

Time complexity O(r · c) hai aur extra space O(r · c) hai.

Aam galti: har square ka ek hi visited flag rakhna. Tab doosre style wali visit kho jaati hai.

**Jo cheez tumhari chaal badalti hai, wo state me honi chahiye.**
