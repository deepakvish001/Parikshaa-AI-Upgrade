## Samasya

**Junction se theek `k` stop door wale stations ke yatri jodo.**

```text
Input           Output
7               13
5 3 8 4 6 1 2
2
```

5 junction hai, 3 aur 8 ek stop door hain, aur 4, 6, 1 aur 2 do stop door. `k = 2` par total 13 hai.

## Samasya samjho

- Har number ek station ke yatri hain, aur `-1` yaani wahan track nahi.
- Station ke stops ki ginti tree me uski **depth** hai.
- `k` sabse door wale station se bada bhi ho sakta hai.

> **Note:** Junction ki depth 0 hai, to `k = 0` sirf junction poochhta hai.

## Hal tak pahuncho

### Example 1: beech ka ek level

`7 1 2 3 -1 -1 4` aur `k = 2` lo. Depth 1 par 1 aur 2. Depth 2 par 1 ke neeche 3 aur 2 ke neeche 4. Total 3 + 4 = 7.

**Kyun ye example?** Doori 2 wale do station alag sides par hain, to dono sides dhoondhni padti hain.

### Brute force

Pehle har station ki doori nikaal kar rakho, phir doori `k` walon ko jodo. Ye do passes me O(n) hai.

### Optimal

Doori ko doosre argument ki tarah saath le jao. Junction ko 0 ke saath call karo, aur har child ko parent se ek zyada. Doori `k` ho to yatri jodo. Na hone wala child kuch nahi jodta. Ek walk har station par ek baar jaati hai.

## Code likho

Input padho, `passengersAt` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stations-k-stops-away-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: junction ko doori 1 se shuru karna, jisse har jawab ek level khisak jaata hai.

**Depth neeche saath jaati hai, har step par ek zyada.**
