## Samasya

**Har din ek mandi chuno taaki kamai minus kiraya sabse bada ho.**

```text
Input         Output
5 5           49
10 3 12 2 2
4 9 4 14 15
```

Kiraya 5 ke saath din 3 ke baad station jaane se 25 + 29 - 5 = 49 bachta hai. Din 1 ke baad jaane se sirf 47, aur paanchon din station par rehne se 46.

## Samasya samjho

- `river[i]` aur `station[i]` din `i` ki kamai hain.
- Kiraya tabhi lagta hai jab mandi badle.
- Pehli mandi muft hai.

> **Note:** Sirf ek achhe din ke liye badalna aksar do kiraye wapas nahi nikaalta.

## Hal tak pahuncho

### Example 1: do din ke faasle par achhi kamai

Kiraya 3, nadi 6, 1, 6 aur station 1, 8, 1 lo. Din 1 ke baad totals 6 aur 1 hain. Din 2 ke baad 1 + max(6, -2) = 7 aur 8 + max(1, 3) = 11. Din 3 ke baad 6 + max(7, 8) = 14 aur 1 + max(11, 4) = 12. Jawab 14.

**Kyun ye example?** Best plan do baar badalta hai, aur dono totals dikhate hain ki wo kis pichhle choice se aaya.

### Brute force

Har din mandi chunne ke saare 2^n tareeke try karo. Das din ke liye theek, 100000 ke liye namumkin.

### Optimal

Aaj ka kiraya sirf is par depend karta hai ki kal tum kahan the. To do numbers rakho: nadi par khatam hone wala best total aur station par khatam hone wala. Naye nadi total ke liye ya to tum wahin the, ya station se `f` dekar aaye. Bada lo aur aaj ki kamai jodo. Station ke liye bhi yahi karo, dono ki purani values se. Aakhri din ke baad jawab dono me bada hai.

## Code likho

Input padho, `bestEarning` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-mandis-switching-fare-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: har din zyada kamai wali mandi chunna, ya station nikaalte waqt nadi ki nayi value lagana.

**Jab agla kadam pichhle choice par depend kare, to har choice ke liye ek best value rakho.**
