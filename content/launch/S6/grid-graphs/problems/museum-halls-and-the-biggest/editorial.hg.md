## Samasya

**Plan par hall ginna aur sabse bade hall ki tiles batana.**

```text
Input   Output
2 4     2 3
..#.
.##.
```

Left ki teen floor tiles sides se judi hain. Wall wala column unhe right ki do tiles se alag karta hai. Isliye 2 hall hain aur sabse bade me 3 tiles.

## Samasya samjho

- Sirf side wale padosi judte hain, corner wale kabhi nahi.
- Chaaron taraf wall wali akeli floor tile size 1 ka hall hai.
- Floor hi na ho to jawab `0 0` hai.

> **Note:** Grid asal me ek graph hai: har floor tile ek node hai jiske zyada se zyada chaar edges hain.

## Hal tak pahuncho

### Example 1: beech me wall wala plan

Rows `..#` aur `#..` lo. Upar left tile se shuru karo. Wo apne right wali tile tak pahunchti hai. Wahan se neeche row 2 ki beech wali tile, aur phir right wali. Saari 4 floor tiles ek hi hall hain, to jawab `1 4` hai.

**Kyun ye example?** Hall mudta hai, isliye rows ko ek ek karke dekhna kaafi nahi. Padosiyon ke peechhe jaana padta hai.

### Brute force

Har tile ko alag label do aur chhota label padosiyon me copy karte raho jab tak kuch na badle. Lambe ghumavdaar hall me bahut saare rounds lagte hain, jo 100000 tiles ke liye bahut slow hai.

### Optimal

Tiles ko kram se scan karo. Jab aisi floor tile mile jo kisi ne nahi li, to naya hall shuru hota hai. Use stack par daalo, mark karo, aur ek ek tile nikaalte jao. Har nikli tile ke free floor padosi push karo aur usi waqt mark karo. Stack khaali hone par hall poora hai, to uska size sabse bade se milaao. Har tile ek hi baar push hoti hai, isliye kaam `n · m` ke saath badhta hai.

## Code likho

Input padho, `hallSummary` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:museum-halls-and-the-biggest-run]]

Time complexity O(n · m) hai aur extra space O(n · m) hai.

Aam galti: tile ko stack se nikaalte waqt hi mark karna. Tab wo do baar push ho kar do baar gini ja sakti hai.

**Har unvisited tile se ek search theek ek region deti hai.**
