## Samasya

**Har sawaal par batao ki point us waqt maujood kisi disc me hai ya nahi.**

```text
Input    Output
6        YES
+ 2 0    NO
+ 0 -3   YES
? 4 0
? 3 3
- 1
? 0 -6
```

(2, 0) aur (0, -3) wale lamps ke saath point (4, 0) par 16 ≤ 16 hai, to roshan. Point (3, 3) par 18 ke saamne 12 aur -18 hain, to andhera. Point (0, -6) par 36 ≤ 36 hai, to roshan.

## Samasya samjho

- Radius diya nahi hai: wo centre se khambe ki doori hai.
- Kinare wala point roshan hai, to koi bhi lamp latka ho to khamba roshan hai.
- Lamp apne `+` event aur `-` event ke beech maujood rehta hai.

> **Note:** Squares kholne par radius poori tarah hat jaata hai. Jo bachta hai wo centre me linear hai.

## Hal tak pahuncho

### Example 1: do lamps ke saamne ek sawaal

Centres (1, 2) aur (3, -1) lo aur point (2, 4). Point ki squared length 20 hai. Dot products ka double 20 aur 4 hai. Pehla lamp 20 tak pahunchta hai, to point roshan hai, theek uske kinare par.

**Kyun ye example?** Point kinare par hai, wahi case jahan strict comparison galat hota hai.

### Brute force

Latke lamps rakho aur har sawaal par sab check karo. 25000 lamps aur 25000 andhere points par ye 600 million se zyada checks hain.

### Optimal

Point P ko centre C wala lamp theek tab roshan karta hai jab `|P|² ≤ 2 (P · C)`. To latke centres ke saath P ka sabse bada dot product chahiye, jo unke convex hull ka koi vertex deta hai. Lamps aate jaate hain, isliye har lamp ko uske time ko cover karne wale segment tree nodes par rakho. Saare lamps ek baar sort karo, to har node ko points kram me milte hain aur upper aur lower hull linear time me banta hai. Sawaal apne leaf se root tak chalta hai aur har node par ek hull me binary search karta hai: `py > 0` ho to upper, `py < 0` ho to lower, aur `py = 0` ho to sirf dono sire.

## Code likho

Input padho, `lampAnswers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fair-lamps-rim-through-pillar-run]]

Time complexity O(n log² n) hai aur extra space O(n log n) hai.

Aam galti: sirf upper hull use karna, ya kinare par strict comparison lagana.

**Ek common point se guzarne wale circles seedhi line wali sharton me badal jaate hain.**
