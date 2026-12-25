## Samasya

**Wo cell dhoondo jahan teeno dost sabse jaldi pahunch sakein.**

```text
Input   Output
2 4     1 1 2
1 2 1
A..B
#C..
```

Row 1, column 2 wali cell ko 1, 2 aur 1 steps chahiye. B ek minute me 2 steps chalta hai, to sab 1 minute me wahan hain.

## Samasya samjho

- Har dost ke liye band cells alag hain.
- Time har dost ka upar round hota hai, aur meeting sabse dheeme ka wait karti hai.
- Tie me kam total steps, phir row, phir column jeetta hai.

> **Note:** Cycle wale ke liye gali bilkul dukaan jaisi hai.

## Hal tak pahuncho

### Example 1: ek chhota corridor aur ek tez dost

Ek row `A...B.C` lo, speeds 1, 2 aur 1. Column 4 ke steps 3, 1 aur 3 hain, to time 3. Column 5 ko 4, 0 aur 2 steps chahiye, time 4. Column 3 ko 2, 2 aur 4, time 4. To column 4 best hai.

**Kyun ye example?** Tez dost ki doori kam matter karti hai, isliye cell paidal walon ki taraf khisakti hai.

### Brute force

Har cell se search shuru karne par kharcha cells ke square jitna hai, 300 by 300 bazaar me billions of steps.

### Optimal

Doori dono disha me barabar hoti hai, isliye teeno doston se search chalao. Teen searches har cell tak har dost ke steps de deti hain. Har search dukaan chhodti hai, aur jiski speed 1 se zyada ho uske liye gali bhi. Phir cells par ek pass: rounded values me sabse bada time hai, aur time, total steps, position ka sabse chhota tuple rakho.

## Code likho

Input padho, `meetSpot` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:three-friends-meeting-spot-lan-run]]

Time complexity O(R · C) hai aur extra space O(R · C) hai.

Aam galti: 1.5 aur 2.0 jaise exact fractions milana jab dono 2 minute me round hote hain.

**Kam starting points se search karo, bahut saari candidate cells se nahi.**
