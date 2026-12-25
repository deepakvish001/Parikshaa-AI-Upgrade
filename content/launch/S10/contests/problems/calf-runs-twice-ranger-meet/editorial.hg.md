## Samasya

**Har sawaal ke liye wo pehla minute nikalo jab ranger aur bachcha ek hi clearing me hon.**

```text
Input           Output
7 4             2
2 3 1 1 4 5 7   1
4 6             2
5 6             -1
1 2
1 7
```

Sawaal 2 me ranger 5 se 4 par jaata hai, aur bachcha 6 se 5 hote hue 4 par, to minute 1 pehli mulaqaat hai.

## Samasya samjho

- `to[i]` clearing `i` se nikalne wala ek hi raasta hai, isliye har walk ek loop me khatam hoti hai.
- Bachcha har minute 2 raaste chalta hai, aur sirf minute ke ant count hote hain.
- Alag loops wale kabhi nahi milte, to jawab `-1` hai.

> **Note:** Ek hi loop par milna hamesha hota hai, kyunki bachcha har minute ranger par ek raasta badhat leta hai.

## Hal tak pahuncho

### Example 1: lambi tail wala ek loop

Loop 1, 2 lo aur tail 5, 4, 3 jo clearing 1 me judti hai. Ranger 4 par hai (depth 2) aur bachcha 5 par (depth 3). Sirf ek jaldi wala minute hai 3 - 2 = 1: ranger 3 par aur bachcha bhi 3 par.

**Kyun ye example?** Isse dikhta hai ki loop tak pahunchne se pehle bhi mulaqaat ho sakti hai.

### Brute force

Dono ko minute minute lagbhag 3n minute tak chalao. 40000 sawaal aur 50000 clearings par ye arabon steps hain.

### Optimal

Jin clearings me koi raasta nahi aata unhe hatate jao, loops mil jaate hain. Phir har clearing ki depth, loop aur entry place nikalo. Jab dono loop ke bahar hain to depths barabar honi chahiye, isliye sirf `t = db - da` kaam kar sakta hai; binary lifting se check karo. Warna `start = max(da, ceil(db / 2))` lo, aur loop ki length ke modulo `t ≡ (place_a - da) - (place_b - db)` solve karo.

## Code likho

Input padho, `firstMeet` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:calf-runs-twice-ranger-meet-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: `t` par binary search karna. Yahan milna "ek baar haan to hamesha haan" wali property nahi hai, kyunki dono phir door ho jaate hain.

**Time ko loop se pehle aur loop par, do hisson me baanto.**
