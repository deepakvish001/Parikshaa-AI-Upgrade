## Samasya

**Deewar ke range hue hisse aur har hisse ke colours ka sum likho.**

```text
Input   Output
3       4
1 6 5   1 4 5
4 9 2   4 6 7
6 8 4   6 8 6
        8 9 2
```

1 se 4 tak sirf stroke 5 hai. 4 se 6 tak strokes 5 aur 2 hain, phir 6 se 8 tak strokes 2 aur 4, aur stroke 2 akela 9 tak jata hai.

## Samasya samjho

- Stroke `[start, end)` cover karta hai, to point `end` us se rang nahi paata.
- Har start ya end par naya piece shuru hota hai.
- Bina paint wale hisse chhod diye jaate hain.

> **Note:** Colour numbers alag hain, phir bhi colours ke do alag sets ka sum same ho sakta hai.

## Hal tak pahuncho

### Example 1: ek ke baad ek strokes jinka sum same hai

Strokes `(0, 3, 9)`, `(3, 6, 4)` aur `(3, 6, 5)` lo. Points 0, 3 aur 6 hain. 0 par sum 9 hota hai. 3 par badlaav -9 + 4 + 5 = 0 hai, to sum 9 hi rehta hai. 6 par wo 0 ho jata hai. Jawab me phir bhi do pieces hain: 0 se 3 aur 3 se 6.

**Kyun ye example?** 3 par sum nahi badalta, par strokes badalte hain, to piece wahan katna zaroori hai.

### Brute force

Saare sire sort karo, aur har paas wale jode ke liye saare strokes check karo. 12000 strokes me 24000 tak points hain, to ye karib 300 million checks hain.

### Optimal

Strokes ka set sirf strokes ke siron par badalta hai. To har aise point ke liye rakho ki wahan sum kitna badalta hai: start par plus colour, end par minus colour. Points par baayen se daayen chalo. Point ka badlaav lagane se pehle running sum pichhle point se ab tak ka hissa batata hai, to sum zero se upar ho to wo hissa likho. Badlaav zero ho tab bhi point ko rakho.

## Code likho

Input padho, `paintPieces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-overlapping-wall-strok-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: same sum wale paas ke pieces ko jodna, ya zero badlaav wale points hata dena.

**Sirf badlaav rakho, phir ek sorted sweep puri line bana deta hai.**
