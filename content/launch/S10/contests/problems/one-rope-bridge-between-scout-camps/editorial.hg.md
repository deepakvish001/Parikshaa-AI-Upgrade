## Samasya

**Har hike ke liye wo naye trails gino jinke baad koi camp unavoidable na bache.**

```text
Input   Output
5 5 4   2
1 2     0
2 3     4
3 1     2
3 4
4 5
1 5
1 3
2 4
5 1
```

Hike 1 se 5 me unavoidable camps 3 aur 4 hain. Camp 3 ke peeche camp 1 wali side {1, 2} hai, aur camp 4 ke peeche camp 5 wali side {5}. To 2 pairs.

## Samasya samjho

- Camp unavoidable theek tab hai jab use hatane se `s` aur `t` alag ho jaayein.
- Pul ko aise har camp ke bahar se ek saath nikalna hai.
- Pairs unordered hain, aur har hike purane trails se shuru hoti hai.

> **Note:** Naya trail sirf routes badhata hai, to kabhi naya unavoidable camp nahi banta.

## Hal tak pahuncho

### Example 1: triangles ki ek chain

Aise triangles lo jo line me camp A aur B par milte hain. Pehle triangle se aakhri tak ki hike me A aur B dono unavoidable hain. Pul ka ek end pehle triangle ke baaki camps me aur doosra aakhri triangle ke baaki camps me chahiye.

**Kyun ye example?** Beech wale triangle ke camps kaam nahi aate: wahan se pul ke baad bhi A ya B se guzarna padta hai.

### Brute force

Har camp hatao, search karo, aur dono sides ka intersection lo. Ye `q · n` searches hain, in limits par namumkin.

### Optimal

Har camp aur har block ka ek node banao, aur block ko uske camps se jodo. `s` se `t` ke tree path ke andar wale camp nodes hi unavoidable camps hain. Pehle wale `c1` ke bahar se nikalne ke liye pul ka ek end `s` ki side me chahiye; aakhri ke liye doosra end `t` ki side me. Ye sides baaki sab cut camps ki sides ke andar hain, to itna kaafi hai. Camps subtree sizes se gino: ya to child ka subtree, ya `n` minus cut camp ka subtree. Path par `s` se do step wala node lowest common ancestor se milta hai.

## Code likho

Input padho, `bridgeChoices` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-rope-bridge-between-scout-run]]

Time complexity O(n + m + q log n) hai aur extra space O(n + m) hai.

Aam galti: path pehle upar jaata ho tab galat side ka poora subtree gin lena.

**Sides ek ke andar ek hain, to cut vertices ki chain ke sirf dono sire jawab tay karte hain.**
