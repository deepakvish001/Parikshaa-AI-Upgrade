## Samasya

**Har token ko us tak ki values ka weighted mean do, jahan weight do positive vectors ka dot product hai.**

```text
Input   Output
1       10.000000
3 1 1   20.000000
0       48.571429
1
2
1
0
3
10
40
70
1 1 1
```

Keys 1, 0 aur 3 badal kar 2, 1 aur 4 ban jaati hain, aur chalte hue weighted means 10, 20 aur 48.571429 hain.

## Samasya samjho

- Map har number par alag chalta hai, aur 0 par uske dono hisse 1 dete hain.
- Padding token kisi ke liye kuch nahi jodta, par use output milta hai.
- Denominator tabhi 0 hai jab koi suna hi nahi gaya, warna wo kitna bhi chhota ho sakta hai.

> **Note:** Agla word likhne ke liye model ko bas yahi do totals rakhne hain, isliye uska store text ke saath nahi badhta.

## Hal tak pahuncho

### Example 1: bane banaye totals par ek query

Maano query features 1 aur 3 hain. Ab tak ke key features ka sum 2 aur 5 hai, aur key features guna values ka sum 10 aur 40. Upar 1 · 10 + 3 · 40 = 130 milta hai, neeche 1 · 2 + 3 · 5 = 17. Output 130 / 17 = 7.647059 hai.

**Kyun ye example?** Isme koi akeli key kaam nahi aati, isliye dikhta hai ki totals kaafi hain.

### Brute force

Har token ka score usse pehle ke saare tokens ke saath nikaalo. 20,000 tokens par ye lagbhag 200 million scores hain, aur poori table 3.2 GB leti hai.

### Optimal

$s$ wale sum mein $\phi(q_t)$ har term mein wahi hai, isliye use aage nikaal sakte hain. Andar $\phi(k_s)$ ka sum bachta hai, `d` numbers, aur $\phi(k_s)$ guna $v_s$ ka sum, `d` by `m` numbers. Features ko `heard` se multiply karo, dono par tokens ke saath `cumsum` chalao, aur dono ki row `t` ko $\phi(q_t)$ se jodo. Jahan sune gaye tokens ki ginti abhi 0 hai, wahan zeros do.

## Code likho

Input padho, `totals_attention` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d · m) hai aur extra space O(n · d · m) hai.

Aam galti: Neeche ek chhota number jod dena. $e^{-20}$ wale do features ka product lagbhag $4 \cdot 10^{-18}$ hai, isliye 0.000001 bhi jawab mita deta hai.

**Score query wale aur key wale hisse mein toot jaaye, to key wala hissa ek baar jodo aur baar baar use karo.**
