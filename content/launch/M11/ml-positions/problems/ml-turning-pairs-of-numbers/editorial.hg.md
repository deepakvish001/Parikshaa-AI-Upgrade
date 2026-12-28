## Samasya

**Dhoondho ki ghume hue vectors ye niyam kyun todte hain ki sirf doori maayne rakhti hai, aur ghumana theek karo.**

```text
Input       Output
2           4.387563
1 1 4 100   4.387563
3
5
1 2 2 1
2 1 1 2
1 1 4 100
13
15
1 2 2 1
2 1 1 2
```

Dono cases mein key query se 2 seats aage hai. Sahi ghumana jode ke dono teeron ko barabar angle se khiskata hai, isliye dono baar score 4.387563 hai.

## Samasya samjho

- Joda matlab do paas paas ke columns, ek hi angle ke saath.
- Seat 0 ka angle 0 hai, isliye wahan kuch nahi ghoomta.
- Ek joda ho to angle bhi ek hi hai, isiliye `d = 2` ne galti chhupa di.

> **Note:** Ghumana sirf queries aur keys par lagta hai; jo values mix hoti hain unhe nahi chhedte.

## Hal tak pahuncho

### Example 1: seat 1 par do jode

1 0 1 0, base 4, seat 1 lo. Angles 1 aur 0.5 hain. Sahi ghumane se cos 1 = 0.54, sin 1 = 0.84, cos 0.5 = 0.88, sin 0.5 = 0.48 aata hai. Toota program angles 1, 0.5, 1, 0.5 leta hai aur 0.54, 0.48, 0.54, 0.48 deta hai. Uske pehle jode ki lambai 0.72 hai, 1 nahi.

**Kyun ye example?** 1 0 se shuru karne par har joda apna cosine aur sine seedha dikha deta hai.

### Brute force

Har vector ke har jode ke liye dono formulas seedhe loops mein likho. Dheema hai, par tez version ko milane ke liye bharosemand jawab hai.

### Optimal

Saathi wali table sahi hai: pehle number ke saath minus doosra, aur doosre ke saath pehla. Sirf angles galat bichhe hain. `np.repeat(angles, 2, axis=1)` se a0 a0 a1 a1 banta hai, to har jode ke dono columns saath ghoomte hain.

## Code likho

Input padho, `turn` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m·n·d) hai aur extra space O((m + n)·d + m·n) hai.

Aam galti: Chipkaaye hue angles ke hisaab se saathi badal dena. Tab column k ka joda column k + d/2 se banta hai. Khiskane wali jaanch pass ho jaati hai, par ye doosra niyam hai aur scores bhi doosre deta hai.

**Do columns ek teer ki tarah tabhi ghoomte hain jab unka angle ek ho.**
