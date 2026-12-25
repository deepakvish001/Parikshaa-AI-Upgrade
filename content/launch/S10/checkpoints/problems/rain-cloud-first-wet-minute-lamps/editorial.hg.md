## Samasya

**Har lamp ke liye wo pehla poora minute nikalo jab chalta convex cloud use dhak le.**

```text
Input     Output
3 5 2 0   0
0 0       2
4 0       -1
0 4       3
4 0       -1
8 0
3 5
10 0
-3 1
```

Sample 1 me lamp (8, 0) tak sabse pehle cloud ka aage wala corner pahunchta hai, theek minute 2 par.

## Samasya samjho

- Cloud sirf khisakta hai, to ye lamp ko ulta chalane jaisa hai.
- Lamp ek minute se kam time ke liye bhi dhak sakta hai, do photos ke beech.
- Edge ko chhoona bhi gina jaata hai.

> **Note:** Ulta chalta lamp ek ray banata hai, aur ray convex shape ko ek hi tukde me kaatti hai. Isliye lamp ke geele times ek interval hain.

## Hal tak pahuncho

### Example 1: patli patti aur tez hawa

Cloud x = 0 se 2 wala square ho aur hawa 5 per minute. x = 9 wala lamp tab dhakta hai jab 7 ≤ 5t ≤ 9, yaani t 1.4 se 1.8. Usme koi poora number nahi, to jawab -1. x = 11 wala lamp t 1.8 se 2.2 tak dhakta hai, to jawab 2.

**Kyun ye example?** Ye dikhata hai ki arrival time ko upar round karna kaafi nahi: jaane ka time bhi matter karta hai.

### Brute force

Minute par minute try karo aur har edge test karo. 20000 minutes, 30000 edges aur 30000 lamps tak ye namumkin hai.

### Optimal

s = v × p (hawa ke aar paar) aur u = v · p (hawa ke saath) lo. Cloud ke liye s kabhi nahi badalta aur u har minute vx² + vy² badhta hai. Har s ke liye sabse chhota aur sabse bada u rakho, aur unki lower aur upper hull banao. Jis lamp ka s cloud ki range se bahar hai, jawab -1. Warna har hull me s wala edge binary search karo. Dono u values poore numerator wale fractions hain. Unse entry time ka ceiling (kam se kam 0) aur exit time ka floor lo. Sab kuch integers me rehta hai.

## Code likho

Input padho, `firstWet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rain-cloud-first-wet-minute-la-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: decimals use karna aur theek poore minute wale time ko galat taraf round karna.

**Axes aise badlo ki movement ek axis par ho, phir har point ke liye bas ek cut chahiye.**
