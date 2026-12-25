## Samasya

**Har request ke liye wo gaane gino jinke code ka x ke saath gcd zyada se zyada k hai.**

```text
Input   Output
6       1
1 6     1
1 4     1
3 6 3
3 9 1
2 6
3 4 5
```

Gaane 6 aur 4 ka request 6 ke saath gcd 6 aur 2 hai, to k = 3 par sirf ek gaana gina jaata hai.

## Samasya samjho

- Playlist requests ke beech badalti hai.
- Barabar codes har baar gine jaate hain.
- Limit k har request me alag hai.

> **Note:** 10^5 tak ke code ke zyada se zyada 128 divisors hote hain.

## Hal tak pahuncho

### Example 1: haath se ek weight

x = 6 aur k = 2 lo. Divisors 1, 2, 3, 6 hain. Weights h(1) = 1, h(2) = mu(2) + mu(1) = 0, h(3) = mu(3) = -1, h(6) = mu(6) + mu(3) = 0. To jawab count[1] - count[3] hai, yaani jo 3 se divide nahi hote, aur yahi gcd 1 ya 2 wale hain.

**Kyun ye example?** Weights gcd ki limit ko kuch counters me badal dete hain.

### Brute force

Har gaane ke saath gcd lo: worst case me lagbhag 6 · 10^8 gcd calls.

### Optimal

Theek g gcd wale gaane un d par mu(d/g) count[d] ka sum hain jahan g, d ko aur d, x ko divide kare. g ≤ k par jodkar sums palto to divisor d ko weight h(d, k) milta hai: d ke g ≤ k divisors par mu(d/g) ka sum. Ye sirf d aur k par depend karta hai, to har d ke sorted divisors par prefix sums rakho. Har request me x ke har divisor par ek binary search.

## Code likho

Input padho, `mixCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:song-requests-with-small-commo-run]]

Time complexity O(V log V + q · 128 · log 128) hai aur extra space O(V log V) hai.

Aam galti: Playlist badalne ke baad purane jawab rakhna, ya k se strictly chhota ginna.

**Sums palto aur limit ko ek pehle se nikale weight me rakho.**
