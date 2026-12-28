## Samasya

**Aise variance function ko theek karo jo stopwatch times par sahi aur clock times par galat hai.**

```text
Input                                                     Output
1                                                         2.375000 2.375000
2 4
10.50 12.00 11.00 14.50
1200000010.50 1200000012.00 1200000011.00 1200000014.50
```

Sample 1 ki dono races mein farq ek jaise hain, isliye dono variance barabar hain. Toota function sirf pehla sahi nikaalta hai.

## Samasya samjho

- Toote function ka formula exact maths mein sahi hai, isliye chhote tests pass ho jaate hain.
- Ek row ek race hai: mean `axis=1` par liya jaata hai, har race ka ek mean.
- Hum `d` se divide karte hain, jo runners ki ginti hai.

> **Note:** Is dikkat ka naam **catastrophic cancellation** hai: do lagbhag barabar, round kiye hue numbers ghatane par zyada tar rounding ki galtiyan hi bachti hain.

## Hal tak pahuncho

### Example 1: 4 digits wali machine

Times 1001 aur 1003. Squares 1002001 aur 1006009, 1002000 aur 1006000 ban kar store hote hain, mean 1004000. Mean 1002 ka square 1004004 hai, wo bhi 1004000 ban jaata hai. Farq 0 hai, par asli variance 1 hai. Pehle 1002 ghatao to -1 aur 1 bachte hain, jinke squares ka mean 1 hai.

**Kyun ye example?** Sirf 4 digits ke saath haath se dikh jaata hai ki float apne 16th digit par kya karta hai.

### Brute force

Exact fractions kabhi round nahi hote, isliye dono formula chalte hain. Par wo floats se bahut dheeme hain.

### Optimal

`keepdims=True` ke saath har race ka mean ghatao, taaki means ek column rahen aur rows ke saamne baithen. Dooriyan chhote numbers hain, apne saare digits ke saath. Unka square lo aur row mein average karo.

## Code likho

Input padho, `time_spread` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d) hai aur extra space O(n d) hai.

Aam galti: Negative jawab ko 0 bana dena. Minus sign to sirf dikhne wala hissa tha; 512 jaise jawab phir bhi galat rehte hain.

**Pehle ghatao, jab tak numbers ke paas apne digits hain, square baad mein karo.**
