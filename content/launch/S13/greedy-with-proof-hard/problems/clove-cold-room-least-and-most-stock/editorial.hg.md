## Samasya

**`n` din tak har raat ki stock limits ke andar laung ka vyapar karo, sabse bade profit ke saath.**

```text
Input             Output
4                 42
5 10 2 8 0 4 1
3 20 3 15 1 4 1
2 12 2 25 0 5 2
0 9 4 18 0 5 0
```

Room me sirf 4 kg aata hai, to saste din par 5 nahi, 4 kg milta hai. Sum 119 - 64 - 13 = 42 hai.

## Samasya samjho

- Limits raat ko lagti hain, din ki khareed-bikri ke baad.
- Raat ka kharcha us stock par hai jo rehta hai.
- Agar koi limit nahi rakhi ja sakti, to number nahi, shabd print hota hai.

> **Note:** Ek hi din khareedna aur bechna allowed hai, to dono ke kram se fark nahi padta.

## Hal tak pahuncho

### Example 1: ek din ke steps

Ek din lo jisme `a = 3`, `p = 4`, `b = 2`, `s = 9`, `lo = 1`, `hi = 2` aur `h = 0` hai. 2 kg bechne se sabse kam stock -2 ho jaata hai, 18 rupaye ke saath. Steps -4, -4, -4, -9, -9 hain. 1 par kaatne se pehle teen steps lagte hain: 18 - 12 = 6. 2 par kaatne se ek step bachta hai. To room me 1 kg ke saath profit 6 hai.

**Kyun ye example?** Stock thodi der ke liye 0 se neeche ja sakta hai, aur kaat use theek kar deti hai.

### Brute force

Har stock ka best profit rakhna aur har matra try karna ek din me karib 10^10 steps hai.

### Optimal

`f(x)` shaam ko `x` kilogram ke saath best profit hai. Induction se `f` concave hai: ek din ka vyapar steps ki sorted lists milata hai, aur limits sirf kaatti hain. `lo` par liya gaya step ek aur kilogram paane ka sabse sasta tareeka hai: khareedo, ya ek bikri chhodo. Ek hi entries aur ginti wale do heaps dono sire dete hain, aur ek saanjha number raat ke kharche ke liye saare steps neeche karta hai. Ant me zyada stock kabhi behtar nahi, to jawab sabse kam stock wali value hai.

## Code likho

Input padho, `bestProfit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:clove-cold-room-least-and-most-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `hi` chhota hone par extra stock ko gayab hone dena. Tab jawab `IMPOSSIBLE` hai.

**Concave function steps ki sorted list hai, aur greedy sirf uske siron ko chhoota hai.**
