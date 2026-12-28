## Samasya

**Points ke do groups kitni door hain, ye chaar tarah se naapo: sabse paas ka pair, sabse door ka pair, pairs ka mean, aur squared phailaav ki badhat.**

```text
Input   Output
2       5.000000 5.000000 5.000000 10.666667
2 1 2   4.000000 8.000000 6.000000 36.000000
0 0
0 6
4 3
2 2 1
1
3
7
9
```

Case 1 mein dono distances 5 hain, isliye pehle teen jawab barabar hain. Ward means dekhta hai, jo 4 door hain, aur sizes 2 aur 1: 16 ka 2/3 yaani 10.666667.

## Samasya samjho

- Pair mein hamesha dono jhundon se ek ek panchhi hota hai, kabhi ek hi jhund se do nahi.
- Average pairs par hai, panchhiyon par nahi.
- Ward squared units mein hai, isliye baaki teen se compare nahi hota.

> **Note:** Do jhundon ka mean point ek ho sakta hai aur phir bhi wo alag ho sakte hain. Tab Ward 0 hota hai aur baaki teen nahi.

## Hal tak pahuncho

### Example 1: taar par teen panchhi

`A` mein 0 aur 2 hain, `B` mein 7. Distances 7 aur 5 hain: single 5, complete 7, average 6. Means 1 aur 7 hain, isliye Ward 36 ka 2/3, yaani 24.

**Kyun ye example?** Yahan chaaron jawab alag hain, isliye galat formula turant dikh jaata hai.

### Brute force

Pairs par loop chalao, sabse chhota, sabse bada aur sum rakho. Ward ke liye squared phailaav teen baar nikaalo aur ghatao. 640,000 pairs par plain Python ko kai seconds lagte hain.

### Optimal

Ek broadcast subtraction, `(n, 1, d)` minus `(1, m, d)`, har farq de deta hai. Square karo, aakhri axis par jodo aur root lo: shape `(n, m)` ki table. Uska min, max aur mean pehle teen jawab hain. Ward ke liye axis 0 par dono means lo aur unki squared distance ko `n * m / (n + m)` se guna karo.

## Code likho

Input padho, `four_gaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * m * d) hai aur extra space O(n * m * d) hai.

Aam galti: Dono means ki distance ko average gap maan lena. Distances positions ki tarah nahi katti, isliye pairs ka mean kam se kam utna bada hota hai.

**Teen gap pairs ki table padhte hain; Ward sirf means aur sizes padhta hai.**
