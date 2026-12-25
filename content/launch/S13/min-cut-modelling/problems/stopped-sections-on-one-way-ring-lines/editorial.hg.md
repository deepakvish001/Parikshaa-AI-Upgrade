## Samasya

**Har budget ke liye wo ordered pairs gino jinhe us budget me alag kiya ja sakta hai.**

```text
Input       Output
5 2 3       0 14 20
7 3 1 2 3
4 3 1 4 5
3 4 7
```

Ring 1 ke andar ke 6 pairs 7 ke hain, baaki 14 pairs 4 ke. To budget 3 me koi pair nahi aata, budget 4 me 14 aur budget 7 me saare 20.

## Samasya samjho

- Sirf sections band hote hain, poori line kabhi nahi.
- Price ek direction ka hai, `a` se `b`.
- Jin pairs me safar mumkin nahi unka price 0 hai.

> **Note:** Price 32 bits se bada ho sakta hai.

## Hal tak pahuncho

### Example 1: do rings aur ek common stop

Ring 1, 1 → 2 → 3 jaati hai, cost 4, aur ring 2, 3 → 4, cost 5. 1 se 4 ke liye 4 ka ek section band karte hain. 4 se 1 ke liye bhi 4 lagta hai, par doosre section par.

**Kyun ye example?** Dono directions me alag sections band hote hain par kharch barabar hai.

### Brute force

Har ordered pair ke liye ek flow yaani 249500 flows. Saare groups try karna 2^500 hai.

### Optimal

Jo ring stops ke group se nikalti hai use wapas aana hi hai, to wo jitni baar nikalti hai utni baar andar aati hai. Cut ki dono directions ka kharch barabar hai. Isliye prices symmetric hain aur cut tree chalta hai: stops par chalo, har stop ko uske partner se kaato, aur uski side ke baad wale stops, jinka partner wahi hai, use de do. Pair ka price uske tree path ka sabse chhota edge hai. Edges ko mehnge se saste tak jodo. Jo edge `s` aur `t` size ke groups jodta hai wo `2st` ordered pairs ka price hai. Phir budgets binary search se.

## Code likho

Input padho, `countCheapPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stopped-sections-on-one-way-ri-run]]

Time complexity n - 1 maximum flows, then O(n log n + q log n) hai aur extra space O(n + K + q), K is the sum of all k hai.

Aam galti: har stop ko sirf stop 1 se kaatna. Do stops stop 1 se saste me kat sakte hain, par ek doosre se bahut mehnge me.

**Har pair ke liye flow chalane se pehle poochho ki cuts symmetric hain ya nahi.**
