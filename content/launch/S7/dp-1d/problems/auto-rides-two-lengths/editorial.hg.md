## Samasya

**a ya b lambai ki rides ki sabse sasti series nikaalo jo theek stop n par khatam ho.**

```text
Input           Output
7 2 3           9
1 4 6 2 8 9 3
```

Rides 0 se 2, 2 se 4 aur 4 se 7 ka kharcha 4 + 2 + 3 = 9 hai.

## Samasya samjho

- `fee[i]` stop `i` par utarte waqt deni hoti hai.
- Ride theek `a` ya `b` stops ki hoti hai.
- Stop 0 ka koi kharcha nahi.

> **Note:** Kuch stops tak kabhi nahi pahunch sakte. Table me wo saste nahi dikhne chahiye.

## Hal tak pahuncho

### Example 1: 3 aur 5 stops ki rides

n = 8, a = 3, b = 5 lo, har fee 1. Stops 3 aur 5 ka kharcha 1, stop 6 ka 2, stop 8 par 5 ya 3 se aate hain to 2. Stops 1, 2, 4 aur 7 tak nahi pahunchte.

**Kyun ye example?** Yahan kai stops unreachable hain, isliye infinity ko sambhalna zaroori hai.

### Brute force

Stop 0 se rides ka har kram try karo aur sabse sasta poora safar rakho. `a` chhota ho to kram exponential badhte hain.

### Optimal

Stop `i` tak aakhri ride `i - a` ya `i - b` se shuru hui. To stop `i` ka sabse sasta kharcha uski fee aur un do me se chhota hai. `cost[0] = 0` aur baaki sab infinity rakho, phir left se right bharo. Stop 0 se peeche wala start chhod do, aur jiske dono start infinity hain wo infinity hi rehta hai. Ant me `cost[n]` print karo, ya infinity ho to -1.

## Code likho

Input padho, `cheapestTrip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:auto-rides-two-lengths-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: greedy se sasta agla stop lena, ya na pahunche stops ko 0 chhodna.

**Reachability aur minimum kharcha saath ho to namumkin states ko infinity do.**
