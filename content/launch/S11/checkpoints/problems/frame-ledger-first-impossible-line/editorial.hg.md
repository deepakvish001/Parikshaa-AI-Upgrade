## Samasya

**Lines ek-ek karke jodo aur wo pehli batao jiske baad koi poore non-negative numbers fit na ho.**

```text
Input   Output
3 4     4
1 2 5
2 3 4
1 3 7
2 2 4
```

Lines 1 se 3 tak teen hives ko 4, 1 aur 3 par fix karti hain, aur line 4 hive 2 me 2 maangti hai.

## Samasya samjho

- Har line do hives ko jodti hai, to hives ke group bante hain.
- Ek group me ek unknown `z` har hive tay karta hai: wo `z + c` ya `−z + c` hoti hai.
- Hive kabhi negative nahi ho sakti, na usme aadha frame ho sakta hai.

> **Note:** Sirf equations kaafi nahi: ledger aapas me mel kha sakta hai aur phir bhi negative hive maang sakta hai.

## Hal tak pahuncho

### Example 1: ek chain jo negative ho jaati hai

Lines `1 2 1`, `2 3 5`, `3 4 0`. Hive 2 `1 − z` hai aur hive 3 `4 + z`. Teesri line hive 4 ko `−4 − z` banati hai, jiske liye `z ≤ −4` chahiye. Par `z` kam se kam 0 hai, to line 3 fail hai.

**Kyun ye example?** Yahan koi cycle nahi, phir bhi line namumkin hai.

### Brute force

Har line ke baad har group dobara chalo aur saari equations aur ranges check karo. Ye lagbhag `m` guna `n + m` steps hain.

### Optimal

Ek disjoint set rakho. Har hive root tak ka sign aur offset rakhti hai, aur har root `z` ki range. Ek hi group ki line me, signs ulte hon to `z` kat jaata hai aur constants se `t` banna chahiye. Signs same hon to `z` fix hota hai; wo range ke andar poora number hona chahiye. Do groups ke beech ki line ek root ke number ko doosre se likh deti hai. Us root ki range ko isi formula se badlo, dono ranges intersect karo, aur kuch na bache to fail. Path compression signs aur offsets update karta hai.

## Code likho

Input padho, `firstBadLine` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:frame-ledger-first-impossible-run]]

Time complexity O((n + m) α(n)) hai aur extra space O(n) hai.

Aam galti: ye bhool jaana ki jude hue group ki range naye root par le jaani padti hai.

**Disjoint set har edge par formula aur har root par range rakh sakta hai.**
