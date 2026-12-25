## Samasya

**Ek seedhe cut ki height aisi chuno ki discs ke andar uski kul lambai sabse badi ho.**

```text
Input   Output
3       16.000000000
0 5
6 5
20 1
```

Pehli do discs ke centres height 0 aur 6 par hain. Height 3 par dono centre se 3 door hain, aur har ek me 8 kataai hoti hai.

## Samasya samjho

- Sirf cut ki height se fark padta hai.
- Jis disc se cut guzarta hai wo `2·√(r² − (t − y)²)` jodti hai.
- Jo cut disc ko sirf chhoota hai wo 0 jodta hai.

> **Note:** Saari heights par ek hi search galat hai: door-door discs kai alag humps banati hain.

## Hal tak pahuncho

### Example 1: do overlap karti discs aur ek door wali

Discs (0, 2), (2, 2) aur (20, 1) lo. Height 0 aur 2 ke beech pehli do dono kat-ti hain. Height 1 par har ek `2·√3` deti hai, total lagbhag 6.93. Door wali disc akeli sirf 2 deti hai. Jawab lagbhag 6.93.

**Kyun ye example?** Best height na kisi centre par hai na kisi kinare par, to khaas heights guess karna fail hota hai.

### Brute force

Bahut chhote steps me heights par chalo aur chord lambaiyan jodo. Zaroori accuracy ke liye ye karodon heights ho jaati hain.

### Optimal

Ek chord lambai `2·√(r² − (t − y)²)` `[y − r, y + r]` par `t` ka concave function hai. Concave functions ka sum wahan concave hai jahan sab defined hain. Kat-ti discs ka set sirf `y − r` aur `y + r` par badalta hai. To in values ko sort karo. Har gap me use cover karne wali discs lo. Unka total slope sirf ghatta hai, to bisection se wo height dhundho jahan slope positive se negative hota hai, phir wahan chords jodo. Gaps 400 se kam hain.

## Code likho

Input padho, `bestCut` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-saw-cut-through-discs-run]]

Time complexity O(n^2 · 50) hai aur extra space O(n) hai.

Aam galti: poori range par ternary search chalana, ya sirf centres test karna.

**Concave tukdon ka sum tabhi tak concave hai jab tak wahi tukde maujood hain.**
