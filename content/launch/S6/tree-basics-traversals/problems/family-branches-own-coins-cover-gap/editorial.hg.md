## Samasya

**Un logon ko gino jinki dono side shaakhon ka antar unke apne sikkon se zyada nahi.**

```text
Input          Output
6              3
2 9 1 4 -1 6
```

Do bina bachchon wale gine jaate hain. 9 bhi, jiski sides 4 aur 0 hain. 1 ka gap 6 hai aur head ka bhi 6, dono unke sikkon se zyada. Kul 3.

## Samasya samjho

- Har number ek insaan ke sikke hain, aur `-1` yaani child nahi.
- Side poori shaakh hai, sirf child nahi.
- Gap apne sikkon ke barabar chalta hai.

> **Note:** Insaan ke apne sikke kisi side me nahi aate, par upar jaane wale shaakh ke total me aate hain.

## Hal tak pahuncho

### Example 1: gap jo bas fit hota hai

`4 9 3 2` lo. 4 ke neeche left shaakh me 9 + 2 = 11 aur right me 3, gap 8, jo 4 se zyada. 9 ki sides 2 aur 0 hain, ye fit hai. Do bina bachchon wale gine jaate hain. Jawab 3.

**Kyun ye example?** 4 ki poori left shaakh jodni padti hai, sirf 9 sikkon wala child nahi.

### Brute force

Har insaan ke liye dono shaakhein shuru se jodo. 100000 logon ki line me ye karib 5 billion jod hain, bahut slow.

### Optimal

Shaakh ka total hai insaan ke sikke plus dono child shaakhon ke total. To bachchon ko parents se pehle sambhalo, aur har total ek hi baar banta hai. Har insaan par dono totals ka antar uske sikkon se milao. Bahut lambi line me safe rehne ke liye nodes ko level by level list karo aur list ko ulta chalo.

## Code likho

Input padho, `countCoverable` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:family-branches-own-coins-cove-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: poori shaakhon ki jagah sirf dono children ke sikke milana.

**Har shaakh ek baar, neeche se upar.**
