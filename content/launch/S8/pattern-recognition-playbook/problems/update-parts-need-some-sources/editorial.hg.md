## Samasya

**Jab har part apne koi `k` sources ka intezaar karta hai, to aakhri part kis second par khatam hota hai.**

```text
Input         Output
4             9
5 0 0
2 0 0
9 0 0
3 2 3 1 2 3
```

Parts 1, 2, 3 second 5, 2, 9 par khatam hote hain, to part 4 second 5 par shuru hokar 8 par khatam hota hai, aur jawab 9 hai.

## Samasya samjho

- `k` batata hai kitne sources chahiye, kaunse nahi.
- Sources gol ghoom sakte hain; tab kuch parts kabhi shuru nahi hote.
- `k` = 0 wala part turant shuru hota hai, chahe uske sources listed hon.

> **Note:** Lambi chain me time 2^31 se upar ja sakta hai.

## Hal tak pahuncho

### Example 1: ek part tak do raaste

Part A (10 s), part B (1 s), part C (1 s, B chahiye) aur part D (1 s, A aur C me se 1) lo. B 1 par khatam, phir C 2 par, to D 2 par shuru hokar 3 par khatam, A ke 10 par khatam hone se bahut pehle. Aakhri part A hai, to jawab 10.

**Kyun ye example?** Isse dikhta hai ki jo source pehle taiyaar ho wahi shuruaat tay karta hai, chahe wo chain me gehra ho.

### Brute force

Baar-baar wo adhoora part chuno jo sabse pehle khatam ho sakta hai, har part aur uske sources dekh kar. 30000 parts par ye ek billion ya zyada steps hain.

### Optimal

`k` sources wala part tab shuru hota hai jab time ke kram me uska `k`-va source khatam hota hai. To finishes ko pehle se baad ke kram me sambhalo. `k` = 0 wale har part ko uske apne time ke saath min-heap me daalo. Sabse pehla finish nikaalo, aur use list karne wale har part ka counter 1 ghataao. Counter theek 0 ho to ye uska `k`-va source tha, to use `time + t` ke saath daalo. Baad ke sources counter ko 0 se neeche le jaate hain aur kuch nahi badalta. Agar `n` se kam parts heap se nikle, to baaki kabhi shuru nahi ho sakte.

## Code likho

Input padho, `finishTime` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:update-parts-need-some-sources-run]]

Time complexity O((n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: parts ko milne ke kram me chalana, ya saare sources ka intezaar karna.

**Kuch k-ve arrival par shuru hota hai, to arrivals ko time ke kram me sambhalo aur gino.**
