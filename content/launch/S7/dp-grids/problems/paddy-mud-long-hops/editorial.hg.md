## Samasya

**Limited length ki chhalangon se aakhri patch tak pahunchne ke tareeke gino.**

```text
Input   Output
2 3 2   3
.#.
...
```

Wo right 2 aur phir down, ya down aur phir right 2, ya down aur phir do baar right 1 kar sakta hai. Kul 3 tareeke.

## Samasya samjho

- Chhalang seedhi right ya seedhi down hoti hai, diagonal kabhi nahi.
- Uski lambai 1 se `jump` tak hai.
- Sirf utarne wala patch sookha hona chahiye.

> **Note:** Keechad chhalang nahi rokta. Wo sirf utarna rokta hai, isliye uske apne tareeke zero hain.

## Hal tak pahuncho

### Example 1: keechad ke gap wali ek row

Row `.#..` lo aur `jump` 2. Pehle patch ka 1 tareeka. Keechad wale ka 0. Teesra pehle se 2 ki chhalang se aata hai, to 1. Chautha teesre aur keechad wale se aata hai, to 1.

**Kyun ye example?** Chhalang keechad ke upar se jaati hai, par keechad se aage koi tareeka nahi nikalta.

### Brute force

Har patch se har chhalang follow karo. Tareeke bahut tezi se badhte hain, isliye bada khet kabhi poora nahi hoga.

### Optimal

Sookhe patch ke tareeke uski row ke pehle wale `jump` patches aur column ke upar wale `jump` patches ke tareekon ka sum hain. `jump` bada ho to ek ek jodna mehnga hai. Isliye row ka ek running sum aur har column ka ek running sum rakho. Nayi value jodo, aur jo ab `jump` se door ho gayi use ghatao. Har patch par bas kuch operations lagte hain.

## Code likho

Input padho, `countRoutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:paddy-mud-long-hops-run]]

Time complexity O(n · m) hai aur extra space O(n · m) hai.

Aam galti: keechad wale patch par running sum saaf kar dena, jaise keechad deewar ho.

**Jab cell pichhle cells ki sliding range jodta hai, to dobara jodne ke bajaye sum sambhal kar rakho.**
