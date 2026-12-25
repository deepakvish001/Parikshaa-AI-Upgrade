## Samasya

**Wo right-aur-down routes gino jinka total catch k se divide ho.**

```text
Input   Output
2 3 3   1
1 2 3
4 1 2
```

Teen routes ke total 8, 6 aur 8 hain. Sirf 6, 3 se divide hota hai, to ek route fair hai.

## Samasya samjho

- Route me sirf right aur down moves hote hain.
- Pehla aur aakhri square hamesha gina jaata hai.
- Jawab routes ki ginti hai, modulo `1000000007`.

> **Note:** 100 rows aur columns tak routes ki ginti bahut hi badi hoti hai, to unhe list nahi kar sakte.

## Hal tak pahuncho

### Example 1: do rows aur do columns ka chart

Rows 1 2 aur 3 4 lo, k barabar 2. Ek route pehle right phir down jaata hai aur 1 + 2 + 4 = 7 pakadta hai. Doosra pehle down phir right jaata hai aur 1 + 3 + 4 = 8 pakadta hai. Sirf 8, 2 se divide hota hai, to 1 fair route hai.

**Kyun ye example?** Dono routes ke sire same hain aur sirf ek square ka farak hai, aur wahi fairness badal deta hai.

### Brute force

Har route chalo aur total test karo. Routes lagbhag har step par double hote hain, poore chart par kareeb 10^58.

### Optimal

Fairness sirf total modulo k par nirbhar hai. Isliye har square ke liye har remainder ke saath wahan pahunchne wale routes gino. Upar wale aur baayen wale square ke counts jodo, phir har remainder ko is square ki machhliyon se aage badhao. Jawab aakhri square par remainder 0 ka count hai. Counts ki ek row kaafi hai, kyunki square sirf upar aur baayen dekhta hai.

## Code likho

Input padho, `fairRoutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:trawler-catch-shares-equally-a-run]]

Time complexity O(r · c · k) hai aur extra space O(c · k) hai.

Aam galti: counts shuru karte waqt pehle square ki machhliyan jodna bhool jaana.

**Jab sirf divisibility chahiye, to total nahi, remainder rakho.**
