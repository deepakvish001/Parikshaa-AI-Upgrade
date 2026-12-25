## Samasya

**Deewar ke andar wo vertical line dhoondo jo sabse kam blocks kaate.**

```text
Input     Output
5         2
3 2 3 1
2 4 2
3 2 2 2
2 5 1
3 1 1 4
```

Doori 2 par joint rows 1, 3 aur 5 me hai, kisi aur doori se zyada, to 5 - 3 = 2 blocks katte hain.

## Samasya samjho

- Row tabhi nahi katti jab pipe uske kisi joint se guzre.
- Joint ki position uske baayein wali widths ka jod hai.
- Dono bahari kinare allowed nahi hain.

> **Note:** Width ek billion tak ho sakti hai, to har doori par chalna bahut slow hai.

## Hal tak pahuncho

### Example 1: best joint pehli row me dikhta hi nahi

Rows hain [5], [3, 2], [3, 1, 1] aur [1, 4]. Joint ki dooriyan: koi nahi, phir 3, phir 3 aur 4, phir 1. Doori 3 par do rows hain, to 4 - 2 = 2 blocks katte hain.

**Kyun ye example?** Pehli row me koi joint nahi, isliye saari rows ke joints ginne padte hain.

### Brute force

Har joint par pipe rakho aur saari rows check karo. 50000 blocks par ye karib 2.5 billion steps hain.

### Optimal

Pipe `m` me se utne blocks kam kaatta hai jitni rows me wahan joint hai. Joints ke beech ki line saari rows kaatti hai, to sirf joint positions matter karti hain. Har row me widths jodo, har running sum map me gino, aur aakhri block se pehle ruko. Positions sort karke sabse lamba group dhoondna bhi chalta hai.

## Code likho

Input padho, `fewestCut` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-village-wall-pipe-line-run]]

Time complexity O(B) hai aur extra space O(B) hai.

Aam galti: daayan kinara bhi joint gin lena, jisse har jawab 0 aata hai.

**Sabse kam blocks kaatne hain to sabse popular gap dhoondo.**
