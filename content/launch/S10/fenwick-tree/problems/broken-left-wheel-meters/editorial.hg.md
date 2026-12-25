## Samasya

**Aise signals sambhalo jo kai meters ka baayan wheel mitate hain, ek meter set karte hain, aur range sum dete hain.**

```text
Input         Output
3 5           309 347
5307 8 1002
1 1 3
3 1 3
1 2 3
2 2 40
3 1 3
```

Pehle signal ke baad meter 307, 0 aur 2 hain, to sum 309. Baad me ghar 2 ko 40 par set karte hain aur sum 347 hota hai.

## Samasya samjho

- Signal `l..r` ke har meter ka ek aage wala non-zero digit hatata hai.
- `0` dikhane wala meter nahi badalta.
- Set message meter ko nayi reading deta hai, jise phir hit kiya ja sakta hai.

> **Note:** Badlav har meter ke digits par tika hai, to poori range me ek hi amount nahi joda ja sakta.

## Hal tak pahuncho

### Example 1: ek meter ki zindagi

Meter 4070 dikhata hai. Ek signal 70 chhodta hai, agla 0, aur uske baad wo kabhi nahi badalta. Sirf do asli badlav hue.

**Kyun ye example?** Isse dikhta hai ki signals kitne bhi hon, asli badlav kam hote hain.

### Brute force

Har signal ko range ke har ghar par chalao. 50000 ghar aur 50000 signals me karib 2.5 billion steps lagte hain.

### Optimal

Reading me zyada se zyada 10 wheels hain, to set message ke bina wo 10 se zyada baar nahi badalti. Ek set message zyada se zyada 10 naye badlav deta hai. To kul asli badlav `10 · (n + q)` tak hain. Non-zero meters ki positions aise structure me rakho jo `l` se agli par kood sake. Har ek ki nayi reading nikalo aur farq Fenwick tree me jodo. Sum ke sawaal do prefix sums hain.

## Code likho

Input padho, `wheelTotals` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:broken-left-wheel-meters-run]]

Time complexity O((n + q) · 10 · log n) hai aur extra space O(n) hai.

Aam galti: ye bhoolna ki set message khatam ho chuke meter ko phir non-zero bana sakta hai.

**Agar har element thodi hi baar badal sakta hai, to sirf unpar jao jo abhi badal sakte hain.**
