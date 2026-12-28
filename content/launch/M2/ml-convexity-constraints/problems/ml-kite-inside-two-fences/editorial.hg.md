## Samasya

**Har planned position ke liye box ka sabse paas wala point aur ball ka sabse paas wala point nikalo, aur dono moves ki length.**

```text
Input        Output
1            4.000000000 2.000000000 6.708203932
3 2 1 5.00   4.000000000 4.000000000 5.000000000
0.00 0.00    3.000000000 1.000000000 0.000000000
4.00 2.00    3.000000000 1.000000000 0.000000000
1.00 0.00    1.000000000 0.000000000 6.000000000
0.00 0.00    1.000000000 -5.000000000 1.000000000
7.00 8.00    12.708203932 6.000000000
3.00 1.00
1.00 -6.00
```

Pehli patang haath se 10 door hai aur dor 5 hai, isliye wo aadha raasta wapas aati hai. Box mein har coordinate apni limit par rukta hai.

## Samasya samjho

- Dono rules alag alag lagte hain, dono planned position se.
- Allowed rows theek wahin rehti hain jahan hain.
- Aakhri line saari copies ke moves jodti hai, chahe wo print hui hon ya nahi.

> **Note:** Limits ke saath training aksar aise hi chalti hai: aam step lo, phir sabse paas ke allowed point par wapas jao. Lambe gradient ko ek sabse badi length tak kaatna 0 ke chaaron taraf ki ball par yahi move hai.

## Hal tak pahuncho

### Example 1: udaane wala jo 0 par nahi khada

Haath (2, 1) par, dor 2, patang (2, 6) par. Offset (0, 5) hai, length 5. Factor 2/5 hai, isliye naya offset (0, 2) hai, point (2, 3), aur move 3.

**Kyun ye example?** Position (2, 6) ko hi chhota karte to galat jagah pahunchte, kyunki haath 0 par nahi hai.

### Brute force

Rows ko ek ek karke dekho aur dor ke saath aadha-aadha karke dhoondho. Sahi hai, par das lakh rows Python loop mein bahut zyada time leti hain.

### Optimal

Doori ka square ek sum hai jisme har coordinate ka ek term hai, aur box har coordinate ko akela rokta hai, isliye har ek akela clip hota hai. Ball ke liye sabse paas ka point centre tak ki seedhi line par hai. Har row ki ek length lo, factor `r / length` banao jahan length `r` se upar hai, warna 1, aur use `(n, 1)` shape do.

## Code likho

Input padho, `bring_inside` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d) hai aur extra space O(n d) hai.

Aam galti: Factor har row ke liye nikalna. Haath par wali patang ki length 0 hai, aur dor 0 ho to ye 0/0 hai.

**Box coordinate ke hisaab se kaam karta hai, ball row ke hisaab se.**
