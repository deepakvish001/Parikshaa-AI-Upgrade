## Samasya

**Aisi city me jahan har road zyada se zyada ek ring par hai, saare routes ki lambai ke squares jodo.**

```text
Input   Output
5 5     319
1 2 2
2 3 1
3 4 3
4 2 2
4 5 1
```

Ring 2, 3, 4 apne paar jaane wale har pair ko do routes deti hai. Crossings ke dason pairs milkar 319 dete hain.

## Samasya samjho

- `w` road ki lambai hai, aur kiraya poori lambai ka square hai, roads ke squares ka sum nahi.
- Ring ke har taraf ka rasta apna alag route hai, to ek pair ke kai routes ho sakte hain.
- Route aur uska ulta ek hi baar gine jaate hain.

> **Note:** Akeli ek crossing ka koi route nahi, to jawab `0` hai.

## Hal tak pahuncho

### Example 1: barabar sides wala triangle

Ek triangle lo jiski teeno roads 2 lambi hain. Har pair ka ek seedha route 2 lamba hai aur ek teesri crossing se hokar 4 lamba. Yaani har pair par 4 + 16 = 20 aur kul 60.

**Kyun ye example?** Sabse chhoti ring bhi dikhati hai ki dono raste gine jaate hain, lamba wala bhi.

### Brute force

Backtracking se har route chalao. 30000 crossings ki ek street me karib 450 million routes hain, aur rings ki chain me itne ki koi computer nahi chala sakta.

### Optimal

City me depth-first chalo. Har crossing ke liye neeche jaane wale routes ki ginti, sum aur squares ka sum rakho. Sab lambaiyon me d jodne par squares `2·d·sum + d·d·count` se badhte hain. Do groups jodne par `qa·cb + 2·sa·sb + ca·qb` milta hai. Ring par ek running group position ghata kar shift karo aur ek position jod kar.

## Code likho

Input padho, `totalFare` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:every-cab-route-fare-squared-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: ring ka sirf ek rasta ginna, ya do groups milne par `2·sa·sb` wala hissa chhod dena.

**Square wale cost ke paths jodne ke liye ginti, sum aur squares ka sum kaafi hain.**
