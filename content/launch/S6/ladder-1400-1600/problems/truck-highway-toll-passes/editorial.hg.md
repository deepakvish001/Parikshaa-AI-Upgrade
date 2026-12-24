## Samasya

**Zyada se zyada k passes aise lagao ki saare trips ka kharcha sabse kam ho.**

```text
Input    Output
5 3 1    13
1 5 3
2 4 2
2 1 50
1 2 9
3 1
4 1
3 4
```

Tolls ka total 20 hai. Ek pass 7 ya 6 bacha sakta hai, to wo highway 1-2 par lagta hai aur total 13 hai.

## Samasya samjho

- Pass ek highway ka hota hai aur saare trips par chalta hai.
- Zyada se zyada `k` passes kharid sakte ho, kam bhi chalega.
- Jis highway ko koi use nahi karta uska kharcha bina pass ke 0 hai.

> **Note:** Trips kabhi bant-te nahi, to sirf har highway par trips ki ginti chahiye.

## Hal tak pahuncho

### Example 1: teen highways aur do passes

Maan lo teen highways ke tolls 12, 9 aur 30 bante hain, aur passes 5, 11 aur 10 ke hain. Bachat 7, kuch nahi aur 20 hai. k = 1 par teesra pass lo aur 51 - 20 = 31 do. k = 2 par pehla bhi lo aur 24 do.

**Kyun ye example?** Doosra pass tolls se mehenga hai, to pass bacha ho tab bhi wo nahi kharidte.

### Brute force

Har trip par highway-dar-highway chalkar gino, lambe trips me ye 900 million steps hain. Phir road-dar-road passes ki har ginti try karo.

### Optimal

`u` par 1, `v` par 1, aur lowest common ancestor par 2 ghatao. n se neeche tak har town ko parent me jodne par uske upar wale highway ki ginti milti hai. Heavy paths ancestor jaldi nikalte hain. Pehle har toll bharo. Kisi highway par pass `count * t - s` bachata hai, aur ye bachat alag-alag hai. To positive wali sort karo aur `k` sabse badi ghatao. 64-bit numbers lo.

## Code likho

Input padho, `cheapestTolls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:truck-highway-toll-passes-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: jahan fayda ho wahan pass lena aur limit bhool jaana, ya sabse busy highway chunna jabki sabse badi bachat chahiye.

**Choices alag hon aur sirf ginti limited ho, to k sabse achhe fayde lo.**
