## Samasya

**Snake numbering wale lot me har walk ke liye do bays ke beech kam se kam steps batao.**

```text
Input   Output
5 3     5
2 9     2
7 9     0
4 4
```

`w = 5` par bay 2 row 1, column 2 me hai, aur bay 9 row 2, column 2 me. Wo 2 steps left path tak, 1 step neeche aur 2 steps wapas chalta hai, kul 5.

## Samasya samjho

- `x` aur `y` bay ke numbers hain, columns nahi.
- Side paths columns `0` aur `w + 1` hain, aur rows sirf wahan badal sakte hain.
- Ek row ke do bays seedhe jude hain.

> **Note:** Har row ki length same hai, isliye row aur column ek division se milte hain.

## Hal tak pahuncho

### Example 1: right path wala ek walk

w = 3 lo, bay 3 se bay 4 tak. Bay 3 row 1, column 3 me hai, aur bay 4 row 2, column 3 me, kyunki row 2 ulti chalti hai. Wo 1 step right, 1 neeche aur 1 left jaata hai: 3 steps.

**Kyun ye example?** Isse ulti row aur right path ka chunaav dono dikhte hain.

### Brute force

Lot ko grid banao aur start se search karo. Bay numbers 10^9 tak hain, to grid bahut bada hai.

### Optimal

Row (x - 1) ko w se divide karke milti hai aur place remainder hai. 0 se ginne par odd rows me column w minus place hai, warna place plus 1. Same row ho to jawab columns ka antar hai. Warna rows ka antar to lagta hi hai, aur side ke steps c1 + c2 aur 2(w + 1) - c1 - c2 me se chhota hai.

## Code likho

Input padho, `walkSteps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:snake-numbered-bays-walk-back-run]]

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: bhool jaana ki har doosri row ulti chalti hai, ya ek hi row me side path par jaana.

**Pehle numbers ko coordinates banao, phir walk kuch additions hai.**
