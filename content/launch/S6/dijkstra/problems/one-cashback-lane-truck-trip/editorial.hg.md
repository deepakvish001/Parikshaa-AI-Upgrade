## Samasya

**City 1 se city n tak, zyada se zyada ek cashback lane ke saath, sabse kam net kharcha nikaalo.**

```text
Input    Output
4 4 2    4
1 2 5
2 4 6
1 3 8
3 4 9
3 2 10
4 3 2
```

Seedhi trip 5 + 6 = 11 ki hai. 3 se 2 wali lane ke saath 8 - 10 + 6 = 4.

## Samasya samjho

- Highways aur lanes sab one-way hain.
- Zyada se zyada ek lane, wo bhi ek baar, to koi loop baar baar kamaai nahi kar sakta.
- Jawab negative ya zero ho sakta hai.

> **Note:** Dijkstra ko non-negative kharche chahiye. Wo city ko ek baar pakka kar deta hai, aur baad ki negative edge use sasta kar sakti thi.

## Hal tak pahuncho

### Example 1: paise dene wala raasta

Highways 1-2 (3), 2-3 (3) aur 2 se 3 ki lane jo 8 deti hai. Seedhi trip 6 ki. Lane ke saath 3 - 8 + 0 = -5.

**Kyun ye example?** Isse dikhta hai ki jawab zero se neeche ja sakta hai.

### Brute force

Har city ke liye do kharche rakho, lane bachi hui aur use ho chuki, aur saari roads se behtar karo jab tak kuch badle.

### Optimal

Lane wali koi bhi trip do hisson me tootti hai jinme sirf highways hain. To highways par city 1 se, aur ulti highways par city n se Dijkstra chalao. Phir har lane ek jod hai: `start[a] - c + end[b]`. Bina lane wali trip bhi rakho.

## Code likho

Input padho, `cashbackTrip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-cashback-lane-truck-trip-run]]

Time complexity O((n + m) log m + q) hai aur extra space O(n + m) hai.

Aam galti: lanes ko negative edge bana kar ek Dijkstra me daalna. Wo kai lanes use kar sakta hai aur sasta raasta chhod sakta hai.

**Ek hi negative edge ho to dono taraf se search karo aur use haath se aazmao.**
