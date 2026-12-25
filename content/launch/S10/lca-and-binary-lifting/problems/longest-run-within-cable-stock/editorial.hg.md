## Samasya

**Orders ka sabse lamba block nikaalo jiske poles `budget` metre cable se jud sakein.**

```text
Input       Output
5 5 8       4 2
1 1 2 2
3 4 2 1
4 5 3 5 2
```

Pole 4 aur pole 3 ki doori 10 metre hai, to dono wala koi block 8 me nahi aata. Orders 2 se 5 order 1 ko chhodte hain aur theek 8 metre lete hain.

## Samasya samjho

- Sirf wahi lines bichhti hain jo block ke poles ko jodne ke liye chahiye.
- Do baar named pole ko extra cable nahi chahiye.
- Jawab size aur sabse pehle best block ki pehli position hai.

> **Note:** Fit hone wale block ke andar ka block bhi fit hota hai, isliye two pointers chalte hain.

## Hal tak pahuncho

### Example 1: teen arms wala star

Poles 2, 3, 4 pole 1 se 1 metre par hain. Orders 2, 3, 2, 4 aur budget 2. Pehle teen orders ko 2 metre chahiye. Pole 4 jodne par 3, to order 1 nikalta hai, phir order 2. Best size 3, start 1.

**Kyun ye example?** Jab tak pole 2 ka ek order andar hai wo set me rahta hai, isliye copies ginni padti hain.

### Brute force

Har start se orders ek-ek jodo aur lines mark karo. 40000 orders par karib 800 million blocks hain.

### Optimal

Window ke poles ko depth-first position se likho. Us order me ghoomkar pehle par lautna har zaroori line ko theek do baar chalta hai. To cable in distances ke sum ka aadha hai. Jab pole `x`, `p` aur `s` ke beech aata hai, sum `d(p,x) + d(x,s) - d(p,s)` se badhta hai, aur `x` ke jaane par utna hi ghatta hai. `p` aur `s` dhoondne ke liye positions Fenwick tree ya ordered set me rakho, aur har pole ki copies gino. Jab tak sum budget ke double se zyada hai, left end badhao.

## Code likho

Input padho, `longestRun` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-run-within-cable-stock-run]]

Time complexity O((n + m) log n) hai aur extra space O(n log n) hai.

Aam galti: pole ko hata dena jab window se uska sirf ek order nikla ho.

**Jodne wale tree ka double depth-first order me round trip hai.**
