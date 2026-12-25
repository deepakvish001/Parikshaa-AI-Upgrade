## Samasya

**Do tiles wale 2 by 2 blocks ghumao jab tak pehla farsh doosra na ban jaaye, sabse kam total kharche me.**

```text
Input   Output
3 4     14
LRLR
LRUU
LRDD
ULRU
DLRD
LRLR
1 5 2
3 4 6
```

Ghumaye gaye blocks (2, 3), (1, 1), (1, 3) aur (1, 2) hain, har ek ek baar. Kharcha 6 + 1 + 2 + 5 = 14 hai.

## Samasya samjho

- Chess ke rangon me har tile ek kaali aur ek safed cell dhakti hai.
- Andar ka har grid point theek ek block ka beech hai.
- Turns ka kram bandha hua hai, kyunki block me do poori tiles honi chahiye.

> **Note:** Border ke points kabhi nahi badalte, to wahan dono farsh ek jaise hain.

## Hal tak pahuncho

### Example 1: numbers ki ek row

Row ki cells ko signs +, -, + do. Maano abhi ke farsh me columns 1 aur 2 me `U` hai, aur manchahe me kahin nahi. Column 1 ke baad gap 1 hai, aur column 2 ke baad 1 - 1 = 0. To pehla block ek baar ghoomta hai aur doosra kabhi nahi.

**Kyun ye example?** Dono khadi tiles ek block banati hain, aur gap theek usi block ko dhoondhta hai.

### Brute force

Saare farsh par Dijkstra chalao. 8 by 8 farsh ke karib 13 million roop hain.

### Optimal

Har grid point ko ek height milti hai: cell ki edge par ek kadam rang ke hisaab se `+1` ya `-1` hai, aur tile ke aar-paar ho to ulti taraf teen. Turn sirf beech ki height ko 4 se badalta hai. To block ko kam se kam `|difference| / 4` turns chahiye. Itna kaafi hai: jahan farak positive hai, unme sabse uncha point ek local choti hai aur turant neeche ghumaya ja sakta hai. Grid line par ye farak `U` cells ka alternating sum ban jaata hai.

## Code likho

Input padho, `cheapestTurns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:toy-house-floor-tile-turns-run]]

Time complexity O(R · C) hai aur extra space O(1) besides the input hai.

Aam galti: har block ko zyada se zyada ek baar ghumana. Nested rings me zyada chahiye.

**Aisa number dhoondho jise har move ek hi jagah badle, aur kharcha seedha padh lo.**
