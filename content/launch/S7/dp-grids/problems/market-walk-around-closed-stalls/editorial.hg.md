## Samasya

**Upar-baayein se neeche-daayein block tak ke right-aur-down raaste gino jo band blocks se bachte hain.**

```text
Input   Output
3 3     2
...
.#.
...
```

Beech ka block use nahi ho sakta. Isliye sirf upar aur daayein kinare wala raasta, aur baayein aur neeche kinare wala raasta bachta hai.

## Samasya samjho

- Har string bazaar ki ek row hai.
- Raasta kabhi left ya upar nahi jaata.
- Band block apne se guzarne wala har raasta khatam karta hai.

> **Note:** Ginti bahut tezi se badhti hai, isliye har number ko remainder ke roop me rakho.

## Hal tak pahuncho

### Example 1: do rows aur ek band block

Rows `...` aur `.#.` lo. Pehli row me 1, 1, 1 tareeke. Doosri row me pehle block ko 1 milta hai. Doosra band hai, to 0. Teesre ko upar se 1 aur baayein se 0, yaani 1.

**Kyun ye example?** Isse dikhta hai ki band block apne daayein kuch aage nahi bhejta.

### Brute force

Har block se right aur down try karo aur end tak pahunchne wale raaste gino. 500 rows aur columns par raaston ki ginti me sainkdon digits hote hain, to ye kabhi khatam nahi hoga.

### Optimal

Block me aakhri step upar se ya baayein se aata hai. Isliye uske tareeke un dono ka jod hain. Band block ka 0. Row by row, left se right chalo, `m` length ke ek array ke saath: `ways[c]` tak pahunchte waqt usme upar wali value hoti hai.

## Code likho

Input padho, `countWays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:market-walk-around-closed-stal-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: poore pehle column ko 1 maan lena. Us column me band block ke neeche koi raasta nahi hota.

**Paths ginne ke liye un cells ki ginti jodo jo is cell tak laate hain.**
