## Samasya

**Jab lanes me sirf khule waqt ghus sakte ho, tab crossing n par sabse jaldi pahunchna dhoondho.**

```text
Input        Output
4 4          9
1 2 4 10 0
1 3 1 10 0
3 2 1 1 5
2 4 2 3 4
```

Raasta 1, 2, 4 crossing 2 par minute 4 par pahunchta hai, 7 tak rukta hai aur 9 par pahunchta hai.

## Samasya samjho

- Lane ka cycle `p + c` minute ka hai aur minute 0 par khula shuru hota hai.
- Khula shutter sirf ghusne ke liye chahiye.
- Crossing par rukne ki koi limit nahi.

> **Note:** `c = 0` wali lane hamesha khuli hai. Arrival minutes 32 bits paar kar sakte hain.

## Hal tak pahuncho

### Example 1: wait nikaalna

Ek lane me p = 2, c = 3 aur walk 4 minute hai. Minute 13 par pahunche to 13 mod 5 = 3, yaani band. Agla cycle 15 par shuru hota hai, to 19 par khatam karoge.

**Kyun ye example?** Isse wo ek formula dikhta hai jo search ko chahiye.

### Brute force

Saari lanes ko baar-baar relax karo jab tak kuch behtar na ho. Ulti likhi 25000 lanes ki chain me har round sirf ek crossing pakka karta hai, ek billion se zyada checks.

### Optimal

Agar crossing par minute t par ho sakte ho, to ruk kar baad ke kisi bhi minute par ho sakte ho. To sirf sabse jaldi arrival matter karta hai, aur Dijkstra lagta hai. Sabse chhote pata minute wali crossing lo. Har lane ke liye `r = t mod (p + c)` nikaalo, `r ≥ p` ho to ruko, `w` jodo, aur chhota arrival rakho.

## Code likho

Input padho, `fastestWalk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mall-walk-through-timed-shutte-run]]

Time complexity O((n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: lane ko sirf isliye chhod dena ki pahunchte waqt wo band hai.

**Wait allowed ho to timed gate Dijkstra ke andar sirf edge ka kharch badalta hai.**
