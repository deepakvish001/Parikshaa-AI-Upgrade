## Samasya

**Har minute ke liye stage chuno, chalne par ek minute jaata hai, aur sabse zyada maza lo.**

```text
Input     Output
4         18
5 1 1 1
1 1 6 7
```

Music shuru me 5 deta hai aur comedy aakhir me 6 aur 7. Chalna minute 2 me hota hai, jahan dono stage sirf 1 dete hain.

## Samasya samjho

- Chalne me poora minute lagta hai aur kuch nahi milta.
- Pehla stage apni marzi ka hai.
- Jitni baar chaaho chal sakte ho.

> **Note:** Chalna tabhi faydemand hai jab aage ka maza khoya hua minute wapas de.

## Hal tak pahuncho

### Example 1: der se aane wala bada act

Music `2 2 0` aur comedy `0 0 9` lo. Music par ruke raho to 4. Minute 2 me chalo to time par pahunchte ho: 2 dekho, chalo, 9 dekho, total 11.

**Kyun ye example?** Isse dikhta hai ki chalne ka sahi time aage aane wale acts par depend karta hai.

### Brute force

Positions ki har list try karo. 2^n lists hain, 60000 minute ke liye bahut zyada.

### Optimal

Har minute ke baad do totals rakho: music par ho to best, aur comedy par ho to best. Minute music par khatam karne ke liye ya to tum wahin the aur `a[i]` judta hai, ya comedy par the aur chal kar aaye, kuch nahi judta. Bada wala lo. Comedy ke liye `b[i]` ke saath yahi. Dono ko purani jodi se update karo, aur jawab me bada wala do. Dono 0 se shuru hote hain kyunki pehla stage free hai.

## Code likho

Input padho, `mostFun` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fest-two-stages-walking-minute-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: pehle music update karna aur phir nayi music value se comedy nikaalna.

**Jab future sirf is par tika ho ki tum kahan ho, to har jagah ki ek best value rakho.**
