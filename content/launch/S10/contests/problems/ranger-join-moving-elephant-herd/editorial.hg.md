## Samasya

**Wo sabse pehla minute nikalo jab ranger chalte jhund ke saath ek hi camp par khada ho sake.**

```text
Input         Output
7 4           1
1 2 3 4 3 6   2
1 5 3         1
1 5 5         -1
7 1 3
2 4 7
```

Sawaal 1 me camp `c = 3` aakhri camp ke start se zyada paas hai, aur start se 2 pagdandi door, to jawab 1 hai.

## Samasya samjho

- Jhund har minute ek pata camp par hai, jab tak wo `b` par chala nahi jaata.
- Ranger ruk sakta hai, to use bas samay par pahunchna hai.
- Har sawaal alag hai.

> **Note:** Wo camp `v` par minute `t` me theek tab ho sakta hai jab `dist(c, v) ≤ t`.

## Hal tak pahuncho

### Example 1: camps ki ek line aur ek side pagdandi

Camps ki line `1-2-3-4-5` lo. Jhund 1 se 5 jaata hai aur ranger camp 5 par khada hai. Agar wo wahin ruke to jhund use minute 4 par milta hai. Agar wo jhund ki taraf chale to minute 2 par camp 3 par hota hai, theek jab jhund bhi wahan hai. 1 se 5 ki doori 4 hai, aur uska aadha 2.

**Kyun ye example?** Isse dikhta hai ki ranger ko bas path ke sabse paas wale camp par rukna nahi chahiye.

### Brute force

Har sawaal ke liye `a` aur `c` se jungle me search karo aur path ka har camp try karo. 30000 sawaalon ke liye ye bahut slow hai.

### Optimal

Maano `c` se path par pehla camp `m` hai, doori `d` par, aur `m`, `a` se `j` pagdandi door hai. Path ke camp number `i` ke liye `d + |i - j| ≤ i` chahiye. Agar `d > j` to ye kabhi sach nahi. Agar `d ≤ j` to pehla sahi `i`, `(j + d) / 2` upar round kiya hua hai. Ab `j + d` hi `dist(a, c)` hai, aur `d ≤ j` ka matlab `dist(c, b) ≤ dist(a, b)` hai. To teen tree dooriyan har sawaal ka jawab deti hain.

## Code likho

Input padho, `firstMeeting` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ranger-join-moving-elephant-he-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: ranger ko `m` tak bhejkar `j` jawab dena, ya aadha neeche round karna.

**Pehle path par condition likho, tab tree wala hissa bas teen dooriyan reh jaata hai.**
