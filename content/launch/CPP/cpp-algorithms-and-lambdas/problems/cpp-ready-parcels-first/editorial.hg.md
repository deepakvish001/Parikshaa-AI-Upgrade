## Samasya

**Line ko teen groups mein kaise rakhen ki har group ke andar purana order bana rahe?**

```text
Input    Output
5        2 3
11 1 0   13 15 11 12 14
12 0 1
13 1 1
14 0 0
15 1 1
```

Parcels 13 aur 15 ready aur express hain, isliye usi order mein aage. Phir parcel 11, aur 12 aur 14 pehle jaise peeche rehte hain.

## Samasya samjho

- `express` sirf ready parcels ke liye maayne rakhta hai.
- Har group ke andar order purana hi hai.
- Dono numbers wo jagah batate hain jahan group khatam hota hai.

> **Note:** jo parcel express hai par ready nahi wo group 3 mein hai.

## Hal tak pahuncho

### Example 1: ruka hua express parcel

Codes 1, 2, 3, 4 lo, flags (ready, express) hain (0,1), (1,0), (1,1), (0,0). `ready` se baantne par 2, 3, phir 1, 4 milta hai, aur iterator parcel 1 par hai. Sirf pehle do ko `express` se baantne par 3, 2 milta hai. Line hai 3, 2, 1, 4.

**Kyun ye example?** parcel 1 express hai, phir bhi use ready parcels ke aage nahi aana chahiye.

### Brute force

Teen nayi lists banao, har ek ke liye ek pass, aur jod do. Ye sahi aur tez hai, par jawab ko line mein wapas copy karna padta hai.

### Optimal

`stable_partition(first, last, rule)` un elements ko aage laata hai jin par rule true hai, dono hisson ka order rakhta hai, aur batata hai ki doosra hissa kahan se shuru hota hai. Pehle "ready" ke saath call karo. Returned iterator, naam do `held`, ready parcels ka ant hai. Phir `begin()` se `held` tak "express" ke saath call karo. Doosra return group 1 ka ant hai. `begin()` ghatao to dono numbers mil jaate hain.

## Code likho

Input padho, `arrange` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `std::partition` use karna, jo groups sahi banata hai par andar parcels ko hila sakta hai, ya padosiyon ko swap karke sort karna, jo 80000 parcels ke liye bahut slow hai.

**Jab order zaroori ho, stable partition karo aur uska diya iterator dobara use karo.**
