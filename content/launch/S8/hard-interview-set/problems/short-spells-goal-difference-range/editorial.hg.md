## Samasya

**Zyada se zyada K matches wale wo spells gino jinka total L aur R ke beech ho.**

```text
Input         Output
5 3 1 3       7
2 -1 3 -2 1
```

Prefix totals 0, 2, 1, 4, 2, 3 aur K = 3 par ends 1, 1, 2, 1 aur 2 fair spells dete hain, yaani 7.

## Samasya samjho

- Spell paas paas ke matches ka hota hai aur usme zyada se zyada `K` matches.
- `L` aur `R` dono shaamil hain.
- Goal difference negative ho sakta hai.

> **Note:** Negative values ki wajah se lamba spell chhota total de sakta hai, isliye do chalte ends kaam nahi karte.

## Hal tak pahuncho

### Example 1: ek chhota season

Matches 1, -1, 2, K = 2 aur range 1 se 2. Ek match ke spells: 1 aur 2 fit. Do ke: 1 - 1 = 0 fit nahi, -1 + 2 = 1 fit. Jawab 3.

**Kyun ye example?** Isse wo negative match dikhta hai jo two pointers ka shortcut rok deta hai.

### Brute force

Har start se spell ko K matches tak badhao. K lagbhag 100000 ho to ye karib paanch billion totals hain.

### Optimal

`P[j]` pehle `j` matches ka total ho to `i` ke baad se `j` tak ka spell `P[j] - P[i]` hai. Ye fair hai jab `P[i]` `P[j] - R` se `P[j] - L` tak ho. Saari prefix values sort karke counts Fenwick tree me rakho. `j` aage badhao: `P[j - K - 1]` hatao, range gino, phir `P[j]` jodo.

## Code likho

Input padho, `countSpells` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:short-spells-goal-difference-r-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: purana prefix ek step pehle hatana, ya jawab 32 bit me rakhna.

**Length ki limit ka matlab bas itna hai ki purane prefix sums hatate jao.**
