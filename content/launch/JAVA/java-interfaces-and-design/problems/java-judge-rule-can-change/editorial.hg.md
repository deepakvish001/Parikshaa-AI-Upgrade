## Samasya

**Kaunsi classes program ko score print karne wala code badle bina scoring rule badalne deti hain?**

```text
Input          Output
4              15 5
team 3 5 2 8   13 5
use drop
team 3 5 2 8
use top
```

Pehli team `SumAll` se score hoti hai, `5 + 2 + 8 = 15`. `use drop` ke baad wahi points `13` dete hain, kyunki `2` chhoot jaata hai. Pehla point ab bhi `5` hai.

## Samasya samjho

- Program `ScoreRule` type ka ek object rakhta hai aur sirf `score` call karta hai.
- Sirf ek sabse kam point chhodte hain, chahe kai barabar hon.
- Saare points negative bhi ho sakte hain.

> **Note:** print hua pehla point batata hai ki kisi rule ne array badla ya nahi.

## Hal tak pahuncho

### Example 1: neeche barabari

Points `6 1 1` lo. `SumAll` `8` deta hai. `DropLowest` ek `1` ghatata hai aur `7` deta hai. `TopTwice` sabse bada, `6`, ek baar aur jodta hai aur `14` deta hai. Teeno mein pehla point `6` hi rehta hai, kyunki har rule array ko sirf padhta hai.

**Kyun ye example?** do barabar sabse kam points dikhate hain ki sum se sirf ek hatta hai.

### Brute force

Points copy karo, copy sort karo aur ginne wali jagahein jodo. Sahi hai, par sorting zaroorat se zyada kaam karti hai.

### Optimal

Ye strategy wala idea hai: har rule ek class hai jisme wahi method hai, isliye call karne wala kabhi nahi poochta ki uske paas kaunsa rule hai. Wo `rule.score(points)` call karta hai aur Java abhi pakde object ka version chalata hai. Har rule array par ek baar chalta hai, sum aur zaroorat ho to sabse chhoti ya badi value rakhta hai, dono `points[0]` se shuru.

## Code likho

Ek `ScoreRule` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total k) hai aur extra space O(1) hai.

Aam galti: diye gaye array ko sort kar dena; score sahi aata hai, par caller ka data ab doosre order mein hai.

**Jo behaviour badalna ho use interface ke peeche object bana kar do.**
