## Samasya

**Kursi uthaane ke kam se kam minutes batao jisse har room me pehle jitni kursiyaan ho jaayein.**

```text
Input     Output
4         5
101 305
102 201
203 104
305 202
```

Saari moves jodne par teen rooms me 1 kursi zyada aur teen me 1 kam hai. Do trips floor ke andar hain aur ek floor badalta hai.

## Samasya samjho

- Ek move `from[i]` ka count ghatata hai aur `to[i]` ka badhata hai.
- Room `x` ka floor `x / 100` neeche round karke hai.
- Same floor ka trip 1 minute, baaki har trip 3.

> **Note:** Beech ke kisi room se hokar kursi le jaana seedhe le jaane se sasta kabhi nahi.

## Hal tak pahuncho

### Example 1: floors ke paar ek chain

210 se 215 aur 215 se 310 wale moves ke baad 210 me 1 kam aur 310 me 1 zyada hai; 215 pehle jaisa. 310 se 210 ka ek trip floor badalta hai, to 3 minute, 1 + 3 nahi.

**Kyun ye example?** Beech wala room cancel ho jaata hai, aur dono sire ke floors kimat tay karte hain.

### Brute force

Zyada aur kam kursiyon ki har pairing aazmao. Hazaaron kursiyon par pairings bahut zyada hain.

### Optimal

Har room ke liye mili minus di hui kursiyaan rakho. Positive matlab zyada, negative matlab kam. Har zyada kursi ko theek ek trip chahiye. Jis floor par P zyada aur N kam hain, wo apne andar min(P, N) trips 1 minute me kar sakta hai, isse zyada koi nahi. To jawab 3 · (saari zyada kursiyaan) − 2 · (in minimums ka sum).

## Code likho

Input padho, `carryMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fest-night-chairs-back-to-room-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har kursi ko usi raaste wapas le jaana jis se aayi thi.

**Ek jaisi cheezon me sirf har jagah ka net badlaav matter karta hai.**
