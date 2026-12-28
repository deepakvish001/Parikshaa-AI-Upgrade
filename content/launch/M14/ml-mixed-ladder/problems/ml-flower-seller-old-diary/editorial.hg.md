## Samasya

**Har din ke liye pehle ke dinon ki sales ka mix banao, milte notes ko zyada, purane pages ko kam, har price ke liye ek baar.**

```text
Input       Output
1           0.000000
3 1 1 2     10.000000
0.00 2.00   12.384058
1.00        0.000000
0.00        10.000000
2.00        20.000000
10.00
30.00
20.00
```

Price 2 par purana, zyada milta page aur naya, kam milta page barabar points paate hain, isliye mix seedha average hai, 20.

## Samasya samjho

- Sirf aaj se pehle ke din ginte hain, isliye pehla din zero rehta hai.
- Doori dinon mein gini jaati hai, `i - j`.
- Likeness price par nahi tika hai.

> **Note:** Language models isse un texts ko padhte hain jo training se lambe hain: har kadam ka price kisi bhi doori par chalta hai.

## Hal tak pahuncho

### Example 1: teen din, price 1

Din 3 ka likeness din 1 se 3 aur din 2 se 1 hai. Points 3 - 2 = 1 aur 1 - 1 = 0 hain. Sabse bada ghatao: 0 aur -1. `exp` se 1 aur 0.367879, weights 0.731059 aur 0.268941. Sales 10 aur 20 ka mix 12.689414 hai.

**Kyun ye example?** Yahan purana page jeetta hai, par sirf likeness se jitna milta usse kam se.

### Brute force

Har price ke liye saari jodiyan seedhe loops mein: 1200 din ki aath diaries aur 8 prices par lagbhag 46 million jodiyan, har ek mein dot product.

### Optimal

Ek matrix product saare likeness deta hai. Har price ke liye price guna din-peeche ghatao, aaj aur baad ko minus infinity karo, aur har row ka sabse bada point ghatao. `exp` aur row ke sum se bhaag ke baad sales ke saath ek aur matrix product saare din de deta hai.

## Code likho

Input padho, `old_days_mix` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 (d + h c)) hai aur extra space O(n^2) hai.

Aam galti: Points par seedhe `exp` lagana. 800 par wo infinite hai, aur infinite ko infinite se bhaag dena number nahi hota.

**Pehle band karo, sabse bada ghatao, phir `exp` lo.**
