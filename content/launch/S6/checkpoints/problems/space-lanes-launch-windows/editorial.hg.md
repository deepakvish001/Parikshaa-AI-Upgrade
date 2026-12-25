## Samasya

**Aakhri planet par sabse pehla minute nikalo jab har lane apne period ke multiples par hi shuru hoti hai.**

```text
Input      Output
3 3        8
1 2 4 1
2 3 3 5
1 3 20 1
```

Planet 2 par minute 4 par pahunchte hain. Agli lane 5 ke multiples par chalti hai, to 5 par shuru hokar 8 par utarti hai.

## Samasya samjho

- Wait udaan se pehle hota hai, udaan ke beech nahi.
- Agar abhi ka minute pehle se `p` ka multiple hai to koi wait nahi.
- Lanes dono direction me chalti hain.

> **Note:** Kam lanes ya kam udaan time wala rasta bhi waits ki wajah se dheema ho sakta hai.

## Hal tak pahuncho

### Example 1: wait wale do hops

Lanes 1-2 (t = 3, p = 1) aur 2-3 (t = 2, p = 4) lo. Planet 2 par 3 par utarte ho, 4 tak rukte ho, aur planet 3 par 6 par pahunchte ho.

**Kyun ye example?** Isse dikhta hai ki lane ka cost is par depend karta hai ki tum kis minute par pahunche.

### Brute force

Saari lanes par baar baar jao aur arrival times sudhaaro jab tak kuch na badle. Ulte order me likhi lambi chain me karib n rounds lagte hain.

### Optimal

Pehle pahunchne se tum baad me nahi nikalte, isliye Dijkstra ka order sahi hai. Sabse chhote time `d` wala planet nikalo; har lane ke liye `d` ya uske baad ka pehla `p` multiple lo, `t` jodo aur chhota ho to rakho.

## Code likho

Input padho, `earliestArrival` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:space-lanes-launch-windows-run]]

Time complexity O((n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: shuru karne ka time ke bajaye utarne ka time round karna.

**Jab rukna free hai, to time par depend karne wali edges me bhi Dijkstra chalta hai.**
