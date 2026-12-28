## Samasya

**Wo ek mirror dhoondho jo pehle column ko pehli axis par phenke, aur har column ko usse guzaaro.**

```text
Input   Output
1       -5.000000 -2.200000
2 2     0.000000 0.400000
3 1
4 2
```

Nok (3, 4) se (-5, 0) tak jaati hai, yaani (8, 4) ki taraf. Wahi arrow v hai, aur wo (1, 2) ko bhi (-2.2, 0.4) par bhejta hai.

## Samasya samjho

- Beams columns hain, isliye ek dot product har column ka hai, har row ka nahi.
- Sign ka rule nok ko lamba raasta chalaata hai.
- Pehla number 0 ho to use yahan positive maante hain, isliye alpha negative hai.

> **Note:** Lamba raasta sirf jawab tay karne ka rule nahi hai. Beam pehle se lagbhag bench par ho, to chhota raasta do lagbhag barabar numbers ka farq hai, aur uske digits kho jaate hain.

## Hal tak pahuncho

### Example 1: teen numbers ki beam

Column (1, 2, 2) ki length 3 hai, isliye wo (-3, 0, 0) par girta hai aur v = (4, 2, 2), v · v = 24. Column (3, 0, 0) ka v · w = 12; 12 ka double bata 24 yaani 1, isliye wo (3, 0, 0) - (4, 2, 2) = (-1, -2, -2) banta hai. Uski length ab bhi 3 hai.

**Kyun ye example?** Dono lengths 3 hi rehti hain, aur ye kisi bhi mirror ka jaldi wala test hai.

### Brute force

Mirror ko m by m numbers ki table ki tarah likho aur multiply karo. m = 20000 par ye 400 million numbers hain, 3 GB se zyada.

### Optimal

Mirror asal mein plain table minus ek outer product hai, isliye use banana hi nahi padta. v nikalo, phir ek product se saare v · w ki row, use 2 / (v · v) se scale karo, aur v aur us row ka outer product ghatao. Isme lagbhag 4 · m · n steps lagte hain.

## Code likho

Input padho, `mirror_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m · n) hai aur extra space O(m · n) hai.

Aam galti: alpha ke liye sign function lagana. Wo 0 par 0 deta hai, aur beam tab kahin nahi pahunchti.

**Mirror ek arrow hai, isliye arrow rakho, table kabhi nahi.**
