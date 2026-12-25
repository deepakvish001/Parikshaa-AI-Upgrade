## Samasya

**Wo offices gino jo kam se kam ek shortest route par hain, aur wo jo sab par hain.**

```text
Input   Output
6 6     3 5 3
1 2
1 3
2 4
3 4
4 6
2 5
```

Routes 1, 2, 4, 6 aur 1, 3, 4, 6 dono shortest hain. To 1, 2, 3, 4 aur 6 possible hain, par 2 aur 3 certain nahi.

## Samasya samjho

- Har sadak 1 ginti hai.
- Office 1 aur n har route par hain.
- Certain office possible bhi hota hai.

> **Note:** Shortest route ka k-va office office 1 se theek k sadak door hota hai. To har route har distance ka ek office use karta hai.

## Hal tak pahuncho

### Example 1: do hisson me batkar phir judta rasta

Sadkein 1-2, 1-3, 2-4, 3-4 se D = 2 milta hai. Office 2 aur 3 dono distance 1 par hain, to koi certain nahi. Office 1 aur 4 apni layers me akele hain.

**Kyun ye example?** Isse layer ka niyam dikhta hai: ek distance par do offices matlab choice hai.

### Brute force

Har shortest route list karke milaao. Routes ki ginti practically had se bahar ja sakti hai.

### Optimal

Office 1 se ek BFS aur office n se doosra chalao. Dono ke beech ki doori `D` ho. Office `v` possible hai jab `start[v] + stop[v] = D`. In offices ko `start[v]` ke hisaab se gino. Har shortest route distances 0, 1, ..., D se guzarta hai, har ek par ek office. To kisi distance par ek hi possible office ho to har route use use karta hai. Office n na mile to `-1 0 0` print karo.

## Code likho

Input padho, `routeOffices` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:post-van-offices-on-shortest-r-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: chhoti distance wale har office ko ginna, un dead ends samet jo n tak samay par nahi pahunchte.

**Dono siron se do searches batati hain ki shortest paths par kya hai.**
