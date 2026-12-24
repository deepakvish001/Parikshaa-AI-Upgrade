## Samasya

**Un logon ko gino jinki left aur right shaakh me barabar sikke hain.**

```text
Input         Output
6             5
5 3 3 1 1 2
```

Bina bachchon wale teen log gine jaate hain. Left wala 3 bhi, 1 aur 1 ke saath, aur head bhi, 5 aur 5 ke saath. Kul 5.

## Samasya samjho

- Har number ek insaan ke sikke hain, aur `-1` yaani child nahi.
- Side poori shaakh hai, sirf child nahi.
- Bina bachchon wale ki dono sides 0 hain.

> **Note:** Insaan ke apne sikke milaane me nahi aate, par shaakh ke total me aate hain.

## Hal tak pahuncho

### Example 1: alag shakal, ek total

`9 3 5 2` lo. 9 ke neeche left shaakh me 3 + 2 = 5 aur right me 5, to 9 gina jaata hai. 3 ke paas 2 aur 0. Do bina bachchon wale log gine jaate hain. Jawab 3.

**Kyun ye example?** Sides alag dikhti hain phir bhi barabar hain, to sirf child nahi, poori shaakh jodni padti hai.

### Brute force

Har insaan ke liye dono shaakhein shuru se jodo. 100000 logon ki line me ye karib 5 billion jod hain, bahut slow.

### Optimal

Shaakh ka total hai insaan ke sikke plus dono child shaakhon ke total. To bachchon ko parents se pehle sambhalo, aur har total ek hi baar banta hai. Postorder recursion yahi karta hai. Bahut lambi line me safe rehne ke liye nodes ko level by level list karo aur list ko ulta chalo.

## Code likho

Input padho, `countBalanced` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:family-branches-with-equal-coi-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: poori shaakhon ki jagah sirf dono children ke sikke milana.

**Har shaakh ek baar, neeche se upar.**
