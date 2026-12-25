## Samasya

**Start bay ke har badlav ke baad wo sabse chhoti ride limit nikalo jisse har nozzle ko apna bay mile.**

```text
Input   Output
4 3 2   2
1 1 2   1
3 1
1 3
```

Teeno nozzles bay 1 par hon to wo sirf bays 1 se 1 + K use kar sakte hain, to K = 2 chahiye.

## Samasya samjho

- Nozzle apne start se clockwise K steps tak ke bays use kar sakta hai.
- Ye nozzles aur bays ki matching hai.
- Nozzles kabhi bays se zyada nahi hote.

> **Note:** Matching tabhi banti hai jab nozzles ka har group kam se kam apne size jitne bays tak pahunche.

## Hal tak pahuncho

### Example 1: join ke paar wali bheed

6 bays aur starts 6, 6, 1, 1 lo. Bays 6 aur 1 wale arc me 2 bays par 4 nozzles hain. To K kam se kam 2 hai, aur 2 chal jaata hai: bays 6, 1, 2 aur 3.

**Kyun ye example?** Isse dikhta hai ki arc ring ke end ko paar kar sakta hai.

### Brute force

Har change ke baad har K try karke bipartite matching chalao. Ye limit se bahut bahar hai.

### Optimal

Hall's theorem se ek arc par shuru hone wale nozzles check karna kaafi hai, kyunki alag reachable tukde bays share nahi karte. L start bays wale arc me c nozzles L + K bays tak pahunchte hain, to K kam se kam c − L. Har bay par count − 1 rakho; jawab sabse bada circular arc sum hai, ya 0. Total positive nahi hota, isliye ye best seedha arc aur best prefix plus best suffix me se bada hai. Segment tree ye chaar values rakhta hai, aur har change do leaves update karta hai.

## Code likho

Input padho, `longestRides` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-ride-on-the-factory-ri-run]]

Time complexity O(m + q log m) hai aur extra space O(m) hai.

Aam galti: Sirf seedhe arcs dekhna, ya sirf sabse bheed wale bay ko.

**Lagataar slots wali matching aksar maximum subarray ban jaati hai.**
