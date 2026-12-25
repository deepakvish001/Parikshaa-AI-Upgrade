## Samasya

**lo se hi tak wo numbers gino jinhe do hisson me kaat sako jinka digit sum barabar ho.**

```text
Input   Output
10 50   4
```

10 se 50 me sirf wahi chalte hain jinke dono digits barabar hain: 11, 22, 33 aur 44.

## Samasya samjho

- Sirf digits aur unke sum matter karte hain, number khud nahi.
- Kai sahi cuts wala ticket ek hi baar ginta hai.
- Total ka aadha zyada se zyada 81 hota hai.

> **Note:** Total even hona zaroori hai, to use 2h likh sakte hain.

## Hal tak pahuncho

### Example 1: do-digit tickets ki ek chhoti range

Ticket 2035 lo. Total 10 hai, to h 5 hai. Running sums 2, 2, 5, 10 hain. Teesre digit ke baad sum 5 ho jaata hai, to 203 | 5 sahi cut hai.

**Kyun ye example?** Isse dikhta hai ki sirf running sum matter karta hai, cut ki jagah nahi.

### Brute force

Har number aur har cut try karo. Range me 10^18 numbers ho sakte hain, to ye bahut slow hai.

### Optimal

h fix karo, yaani har taraf ka sum. Number is h ke liye tearable hai agar total 2h ho aur kisi jagah running sum h ho. Digits negative nahi hote, to running sum sirf badhta hai aur flag kaafi hai. Free endings do tables me gino: diye sum wali endings, aur wo endings jinhe pehle cut tak pahunchna hai aur phir h aur jodna hai. N ke digits par chalo aur 1 se 81 tak har h ka jod karo.

## Code likho

Input padho, `tearable` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lottery-ticket-tear-equal-halv-run]]

Time complexity O(81 · 19 · 81 · 10) hai aur extra space O(19 · 81) hai.

Aam galti: har sahi cut ke liye alag gin lena, jisse 10010 ek se zyada baar ginta hai.

**Jab shart me barabar hisson wala cut ho, to pehle total fix karo.**
