## Samasya

**Single readings badalne ke baad, ek range ke andar wo spans gino jahan voltage upar jaata hai.**

```text
Input       Output
5 6         2
9 7 8 5 6   2
2 1 5       0
1 4 10      3
2 1 4
2 4 5
1 1 5
2 1 5
```

Badhne wale spans har reading ko agli reading se milaane par milte hain. Kisi pole ki nayi reading zyada se zyada usse pehle wala aur baad wala span badalti hai.

## Samasya samjho

- Span poles `j` aur `j+1` ke jode ka hota hai, to kul `n-1` spans hain.
- Poles `l..r` wale sawaal me spans `l` se `r-1` tak aate hain.
- Barabar readings badhna nahi hai.

> **Note:** 10^5 tak sawaal hon to har baar lambi range par chalna bahut slow hai.

## Hal tak pahuncho

### Example 1: beech me ek girawat

Readings 6, 2, 9, 9 lo. Spans ke flags 0, 1, 0 bante hain. Pole 3 ko 1 karo: readings 6, 2, 1, 9 aur flags 0, 0, 1 ho gaye. Sirf spans 2 aur 3 dobara check hue. Poles 1..3 ka sawaal spans 1 aur 2 jodta hai aur 0 deta hai.

**Kyun ye example?** Isse dikhta hai ki ek badlaav ek flag band aur doosra chalu kar sakta hai, aur r ke baad wala span nahi ginte.

### Brute force

Har sawaal par l se r tak saari padosi readings milao. n aur q 10^5 hon to karib 10^10 comparisons lag sakte hain.

### Optimal

Jawab 0/1 flags ka jod hai, har span ka ek. Pole i ki reading sirf spans i-1 aur i me aati hai, to update zyada se zyada do flags badalta hai. Binary indexed tree ek position par flag ka farq jodta hai aur koi bhi prefix sum O(log n) me deta hai. Jawab prefix(r-1) minus prefix(l-1) hai. Span chhoone se pehle check karo ki uska number 1 se n-1 ke beech hai.

## Code likho

Input padho, `risingJoints` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rising-voltage-joints-on-feede-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: flags ko r tak jodna. r se r+1 wale span ka ek pole range ke bahar hai.

**Jab property padosiyon ki ho, to use jodon par rakho; ek badlaav sirf do jodon ko chhoota hai.**
