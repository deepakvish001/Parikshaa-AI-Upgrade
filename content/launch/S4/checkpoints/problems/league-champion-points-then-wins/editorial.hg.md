## Samasya

**Sabse zyada points wali team batao, barabari par zyada jeet aur phir chhota number.**

```text
Input   Output
4       2 6
.WDL
L.WW
DL.W
WLL.
```

Team 2 ki do jeet aur ek haar hai, yaani 6 points. Kisi aur team ke 4 se zyada nahi.

## Samasya samjho

- Row `i` me team `i` ke saare results hain.
- Har match do baar likha hai, dono taraf se ek baar.
- Points `3 · wins + draws` hain.

> **Note:** Niyamon ka kram pairs ki tulna hai: pehle points, phir wins.

## Hal tak pahuncho

### Example 1: teen teams

Rows `.WD`, `L.D` aur `DD.` hain. Team 1 ki 1 jeet aur 1 draw hai, to 4 points. Team 2 ka 1 draw, to 1 point. Team 3 ke 2 draw, to 2 points. Team 1 champion hai, 4 points ke saath.

**Kyun ye example?** Chhoti table par har match ke dono taraf check karke point ka niyam dikh jaata hai.

### Brute force

Har record column se banao aur saari teams ko teeno niyamon se sort karo. Table padhne me hi n² lagta hai, to time theek hai, bas likhna lamba hai.

### Optimal

Rows par kram se chalo. `W` aur `D` gino, phir `points = 3 · wins + draws`. Pair `(points, wins)` ko ab tak ke best se milao. Sirf strictly bada ho tab badlo, taaki poori barabari par chhota number rahe.

## Code likho

Input padho, `champion` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:league-champion-points-then-wi-run]]

Time complexity O(n^2) hai aur extra space O(n^2) hai.

Aam galti: sirf points ki tulna karna. Barabar points wali do teams ki jeet alag ho sakti hain.

**Tie ke niyamon ko ek ordered pair banao aur pehla sabse bada rakho.**
