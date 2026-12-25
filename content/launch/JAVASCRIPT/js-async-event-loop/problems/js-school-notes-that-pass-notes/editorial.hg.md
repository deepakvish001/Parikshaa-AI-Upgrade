## Samasya

**Jab har delivery aur notes schedule kare, to notes kis order mein deliver hote hain?**

```text
Input         Output
3 1 1         script over
0 later bus   tick 1
0 soon bell   bell
1 now late    minute 1
              bus
              late
```

Script sirf `bus` aur `bell` ka intezaam karti hai. Pehle microtasks chalte hain: tick, phir `bell`. Clock ka timer `bus` wale se purana hai, isliye minute pehle aata hai. `bus` ke timer ke andar uska `now` child turant deliver hota hai.

## Samasya samjho

- Note parent ki delivery par aage badhta hai, us waqt nahi jab parent lagaya gaya tha.
- Naya microtask khaali ho rahi queue ke ant mein judta hai; naya timer timer line ke ant mein.

> **Note:** saare microtasks, naye bhi, agle timer se pehle chalte hain.

## Hal tak pahuncho

### Example 1: chhote child wala timer

Notes: `tap` `later` hai, `rod` `later` hai, aur `tap` ka ek `soon` child `nut` hai. Na tick, na minute. `tap` ka timer chalta hai: wo `tap` likhta hai aur `nut` ko queue karta hai. `rod` ke timer se pehle microtask queue khaali hoti hai, to `nut` likha jaata hai. Phir `rod`.

**Kyun ye example?** child apne se pehle lagaye gaye note se aage nikal sakta hai.

### Brute force

Shuru mein tree ghoom kar har note ko uski kind se laga dena parent ko bhool jaata hai: `later` note ka `soon` child apne parent se pehle deliver ho jaata.

### Optimal

Delivery ka kaam ek closure mein rakho: text log karo, phir har child ke liye `deliver` call karo. Kind sirf ye tay karta hai ki closure kaise shuru ho: seedha call karo, microtask mein queue karo, ya 0 ms ke timer ko do. `deliver` ka recursion baaki kaam karta hai, aur dono queues order sambhalti hain.

## Code likho

Input padho, `deliver` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: delivery se pehle children ko aage bhej dena, ya microtask ki jagah `process.nextTick` use karna.

**Kaam schedule karo, aur kaam ko aage ka schedule karne do.**
