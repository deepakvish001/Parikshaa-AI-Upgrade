## Samasya

**Jab trip ka har k-va booth free ho, to city 1 se city n tak kam se kam paise nikaalo.**

```text
Input    Output
4 4 2    5
1 2 3
2 3 10
3 4 2
1 3 8
```

Cities 2 aur 3 wale route par 3 dete hain, doosra booth free, phir 2, total 5.

## Samasya samjho

- Booths ki ginti poori trip ki hai, aur dohraaya highway phir gina jaata hai.
- Har k-va booth free hai, sabse mehenga wala nahi.
- Ant me count kuch bhi ho sakta hai.

> **Note:** Truck jaan boojh kar aage peeche jaa sakta hai, taaki free booth mehengi highway par aaye.

## Hal tak pahuncho

### Example 1: chhote toll dekar bada booth free karna

k 3 lo, highway 1-2 ka 2 aur 2-3 ka 90. Seedha jaana 92 ka. 1-2-1-2-1-2-3 me 2, 2, 0, 2, 2, 0 dete hain, chhatha booth free ho jaata hai aur total 8.

**Kyun ye example?** Isse dikhta hai ki sirf cities par shortest route kaafi nahi, count tay karta hai ki free booth kahan aaye.

### Brute force

Har (city, count) ka kharcha rakho aur saari highways se behtar karo jab tak kuch badle.

### Optimal

State banao (city, pichhle free ke baad booths), k counts. Count c se chalna count c+1 mod k par le jaata hai. c agar k-1 hai to kharcha 0, nahi to toll. Saare kharche non-negative hain, to n guna k states par Dijkstra chalta hai. Jawab city n ke k values me sabse chhota hai.

## Code likho

Input padho, `cheapestWithCard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:every-kth-toll-booth-free-run]]

Time complexity O((n + m) · k · log(m · k)) hai aur extra space O(n · k + m) hai.

Aam galti: har city ka ek hi best rakhna, jisse thoda mehenga par behtar count wala state chala jaata hai.

**Jab daam itihaas par depend kare, to wo itihaas state me daalo.**
