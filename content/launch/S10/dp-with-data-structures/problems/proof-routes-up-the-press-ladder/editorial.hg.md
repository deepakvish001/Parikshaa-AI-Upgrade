## Samasya

**Aise upward paths chuno jo koi worker share na karein aur kul pay sabse zyada ho.**

```text
Input    Output
4 3      17
1 2 2
3 1 10
4 4 7
2 2 9
```

Path 3, 2, 1 ke 10 milte hain aur worker 4 7 ke liye khaali rehta hai, to total 17.

## Samasya samjho

- Offer junior se seedha upar senior tak jaata hai.
- Do offers ek bhi worker share nahi kar sakte.
- Worker khaali bhi reh sakta hai.

> **Note:** Jab offer `v` par khatam hota hai, uske path ke bagal me latakti har cheez khaali aur independent hai.

## Hal tak pahuncho

### Example 1: ek side branch wali chain

Path 3, 2, 1 offer leta hai aur worker 4, 2 ko report karta hai. Uski apni team, keemat 7, pay 10 me judti hai.

**Kyun ye example?** Isse chune hue path se latakti teams ka sum dikhta hai.

### Brute force

Offers ka har set try karo. 30000 offers par ye namumkin hai; har path chadhna bhi 600 million steps hai.

### Optimal

dp[v] ko v ki team ka best aur S[v] ko uske children ke dp ka sum maano. v par koi offer na ho to dp[v]=S[v]. Offer u se v ho to: w + S[v] + path ke v se neeche wale nodes y par S[y]-dp[y] ka sum. Workers n se 1 tak lo, to children pehle aate hain. v poora hone par uske subtree ke har node me S[v]-dp[v] jodo, Euler positions aur range add wale Fenwick tree se. Tab u par point query poora path sum deti hai, kyunki u ko sirf v ke neeche wale poore ho chuke ancestors cover karte hain.

## Code likho

Input padho, `bestRoutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:proof-routes-up-the-press-ladd-run]]

Time complexity O((n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: path me neeche latakti teams bhoolna, ya total 32 bit me rakhna.

**Node se upar ka path sum point query ban jaata hai agar har value uske poore subtree me jodi jaaye.**
