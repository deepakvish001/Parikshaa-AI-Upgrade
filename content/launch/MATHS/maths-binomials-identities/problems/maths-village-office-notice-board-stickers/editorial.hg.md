## Samasya

**n by n board par m stickers ke patterns gino, turns tak, aur sheeshe par flips tak bhi.**

```text
Input   Output
2       2
2 2 0   8
3 2 1
```

2 by 2 lakdi board par 2 stickers: 6 sets me 4 paas paas wale aur 2 diagonal wale hain, to 2 patterns.

## Samasya samjho

- Turns hamesha allowed hain, mirrors sirf `g = 1` par.
- Ek pattern sets ka poora group hai jinhe moves jodte hain.
- `m = 0` par 1.

> **Note:** Sets ki list sirf 4 by 4 tak chalti hai.

## Hal tak pahuncho

### Example 1: 3 by 3 board par ek sticker

n = 3, m = 1, lakdi lo. No move saare 9 sets fix karta hai. Half turn sirf centre: 1. Har quarter turn 1. Sum 9 + 1 + 1 + 1 = 12, aur 12 / 4 = 3: corner, edge, centre.

**Kyun ye example?** Isse odd board ke centre cell ka kaam dikhta hai.

### Brute force

m cells ka har set likho, ghumao aur palto, sabse chhota rakho. Chhote boards ke baad bekaar.

### Optimal

Burnside: moves par fixed patterns ka average lo. Move pattern ko tabhi nahi badalta jab har cycle poori bhari ya khali ho. Har move me f single cells aur ek length L ki cycles hain, to single cells par c stickers aur (m - c)/L poori cycles chuno.

## Code likho

Input padho, `boardPatterns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-village-office-notice-bo-run]]

Time complexity O(n² + t · n) hai aur extra space O(n²) hai.

Aam galti: diagonal mirrors ko seedhe mirrors wale fixed cells dena, ya odd board ka centre bhool jana.

**Har move ke cycle shapes likho, phir binomials jodo.**
