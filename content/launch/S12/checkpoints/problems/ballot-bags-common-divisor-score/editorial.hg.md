## Samasya

**Line ko zyada se zyada `L` bundles ke bags me kaato taaki gcd minus `C` ka sum sabse bada ho.**

```text
Input   Output
3 3 2   13
6 4 9
```

6, 4, 9 me saath rakhne par gcd numbers se bahut chhota ho jaata hai, isliye har bundle ka alag bag: 4 + 2 + 7 = 13.

## Samasya samjho

- Har bag padosi bundles ka block hai.
- Har bag `C` deta hai, isliye `C` bada ho to lambe bags behtar ho sakte hain.
- Har bundle pack karna zaroori hai, isliye total negative ho sakta hai.

> **Note:** Greedy fail hota hai kyunki do bags jodne se ek seal bachti hai par bada gcd barbaad ho sakta hai.

## Hal tak pahuncho

### Example 1: ek seal ki bachat banaam chhota gcd

10, 20, 15 lo, `C = 6`, `L = 3`. Ek bag se 5 - 6 = -1. Bags (10, 20) aur (15) se 4 + 9 = 13. Teen bags se 4 + 14 + 9 = 27, jo jeetta hai.

**Kyun ye example?** Isme seal ke kharche aur gcd ke beech ka trade dikhta hai.

### Brute force

Har end ke liye chalte gcd ke saath saare starts try karo. `L = n = 6·10^4` par ye arabon steps hain.

### Optimal

`best[i]` ko `i` bundles ka jawab maano. Aakhri bag ke saare starts par gcd lagbhag 30 se zyada baar nahi badalta, kyunki har badlav use kam se kam aadha karta hai. (gcd, pehla start, aakhri start) ke groups rakho. Naya bundle har gcd ko naye number ke saath gcd se badalta hai, barabar padosi jodta hai, apna group jodta hai aur `L` se purane starts kaatta hai. Group ke andar gcd fixed hai, to sirf sabse bada `best[start]` chahiye: `best` ke saath badhti sparse table turant batati hai.

## Code likho

Input padho, `bestScore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ballot-bags-common-divisor-sco-run]]

Time complexity O(n · log V · log n) hai aur extra space O(n log n) hai.

Aam galti: `best` sirf group ke pehle ya aakhri start par lena. `best` upar neeche hota hai, isliye range maximum chahiye.

**Har end par kam alag gcd hone se quadratic DP tez ban jaata hai.**
