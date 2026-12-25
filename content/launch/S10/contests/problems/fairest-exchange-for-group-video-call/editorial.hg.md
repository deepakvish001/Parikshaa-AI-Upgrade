## Samasya

**Har call ke liye wo exchange batao jiska users tak sabse bada signal time sabse chhota ho.**

```text
Input     Output
6         1 8
1 4       2 4
1 5
2 1
2 4
3 3
2
3 4 5 6
2 4 1
```

Pehle sample ki call 1 me sabse door users 5 aur 6 hain, 16 door. 16 ka aadha 8 hai, aur exchange 1 dono se theek 8 door hai.

## Samasya samjho

- Host ka delay usse sabse door wale user se tay hota hai.
- Farthest jodi ke path se bahar wala host us jagah se kabhi accha nahi jahan wo path se judta hai.
- Cable times alag hain, isliye beech time me naapo, cables ki ginti me nahi.

> **Note:** Kisi bhi user se sabse door `a` lo, aur `a` se sabse door `b`: `a` aur `b` ek farthest jodi hain.

## Hal tak pahuncho

### Example 1: alag-alag cables wala ek path

Teen cables ka path, times 10, 1, 1, aur users dono siron par. Jodi 12 door hai. Door wale sire se chadhte hue 1 aur 2 tak 6 ke andar hain, par agla node 12 door hai. To 2 par wale node (delay 10) ko uske upar 12 wale (delay 12) se compare karo. Host 2 wala node hai.

**Kyun ye example?** Isse dikhta hai ki best node beech ke kisi bhi taraf ho sakta hai.

### Brute force

Har user se poora tree chalo aur har exchange par sabse badi doori rakho. Ye n guna k ka sum hai, ek billion se zyada steps.

### Optimal

Binary lifting tables banao. Doori `root[u] + root[v] - 2 · root[lca]` hai. Pehle user se sweep karke `a` lo, `a` se sweep karke `b`. `a` wo ho jo exchange 1 se zyada door hai; tab beech uske upar wale raaste par hai. Jab tak chadha hua time aadhe se zyada na ho, `a` se lift karo. Us node ko parent se compare karo; tie par parent ka number chhota hai.

## Code likho

Input padho, `relaySpots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fairest-exchange-for-group-vid-run]]

Time complexity O((n + q + K) log n) hai aur extra space O(n log n) hai.

Aam galti: time ki jagah cables ginna, ya parent check na karna.

**Group ka centre sirf uski farthest jodi par depend karta hai.**
