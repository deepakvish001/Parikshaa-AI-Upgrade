## Samasya

**Har tractor ke liye hourly rate ki sabse chhoti poori katauti batao jisse wo kisi lambai par sabse sasta ho.**

```text
Input   Output
5 10    0 0 0 4 -1
0 8
20 3
40 1
35 5
100 4
```

Teen tractor pehle se kahin jeette hain. Chauthe ko 4 ki katauti chahiye, aur paanchva muft ghanton me bhi mehenga hai.

## Samasya samjho

- Ek baar me sirf ek maalik apna rate badalta hai.
- Barabari bhi jeet hai.
- Lambai 1 se H tak poore ghante hain.

> **Note:** H ek billion tak hai, to lambai ek ek karke try karna namumkin hai.

## Hal tak pahuncho

### Example 1: ek tangent

Sabse sasta kharch `min(6h, 20 + h)` hai aur ek tractor ki fee 12, rate 5 hai. `h = 4` par envelope 24 hai, to slope `(24 - 12) / 4 = 3`. `h = 10` par `(30 - 12) / 10 = 1.8`. Sabse bada 3 hai, `h = 4` par, to katauti 2.

**Kyun ye example?** Best lambai envelope ka kona hai, koi sira nahi.

### Brute force

Har tractor ke liye har katauti aur har lambai try karo. Billion lambaiyon me ye kabhi khatam nahi hota.

### Optimal

Maano `E(h)` envelope hai. Katauti `d` tab kaafi hai jab kisi `h` par `E(h) ≥ fee + (rate - d) * h` ho, to `rate - d` sabse bade `(E(h) - fee) / h` ka floor hai. Har piece ka pehla poora ghanta rakho. Piece `f + r*h` par ratio `r + (f - fee) / h` hai, jo `f < fee` hone par badhta hai aur `f > fee` hone par girta hai. Pieces ke `f` left se right badhte hain. To `f ≥ fee` wala pehla piece binary search karo aur uska pehla ghanta aur usse theek pehla ghanta jaancho. Katauti `rate` se badi ho to `-1`.

## Code likho

Input padho, `rateCuts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smallest-rate-cut-to-win-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: C++ ya C me negative numbers ko divide karke use floor maan lena.

**Ek point se concave graph tak ka best ratio tangent hai, aur tangent ek binary search hai.**
