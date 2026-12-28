## Samasya

**Ek scan ko tab tak ghumao aur khiskao jab tak uske points aur doosre scan mein unke sabse paas ke partners badalna band na karein.**

```text
Input      Output
1          1.000000 0.000000 0.000000 0.000000 1.000000 0.000000 0.000000 0.000000 1.000000
4 4 3 10   -0.500000 0.000000 0.000000
0.5 0 0    1 0.000000
4.5 0 0
0.5 3 0
9 9 5
0 0 0
4 0 0
0 3 0
-6 2 1
```

3 asli points barabar 0.5 khiske hain, isliye pehla fit hi bilkul sahi hai aur doosra round sirf pakka karta hai.

## Samasya samjho

- Har fit diye hue points se shuru hota hai, isliye rounding ki chhoti galtiyan jama nahi hoti.
- Chhaantna isi round ki distances dekhta hai; point baad mein wapas aa sakta hai.
- Jodiyon ke tareeke ginti ke hain aur koi step rakhe hue sum ko badhata nahi, isliye loop khatam hota hai.

> **Note:** Nateeja shuruaat par nirbhar hai. Bade ghumaav se loop galat jagah bade error ke saath baith sakta hai.

## Hal tak pahuncho

### Example 1: galat partner wala ek point

Ek shaam ka point 0.6 par hai, subah ke points 0 aur 1 ke beech, aur 1 se juda hai. Do aur points, jinki jodi behtar hai, scan ko 0.4 peeche kheenchte hain. Ab wo 0.2 par hai, partner 0 ban jaata hai, aur agla fit behtar jodi se hota hai.

**Kyun ye example?** Isse dikhta hai ki achhi jodiyan kharab jodi ko kaise theek karti hain.

### Brute force

Har round mein points ki saari jodiyon par loop chalao. 2,000 points aur 25 rounds mein ye 100 million distances hain, saade Python mein bahut dheema.

### Optimal

Sabse paas wale ki squared distances ek matrix product se milti hain. Mean ghatane ke baad $A^\top B = U S V^\top$ se $R = V\,\text{diag}(1, 1, d)\,U^\top$ milta hai, $d = \det(V U^\top)$, aur $t$ ek mean ko doosre par le jaata hai.

## Code likho

Input padho, `snap_scans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rounds · n · m) hai aur extra space O(n · m) hai.

Aam galti: $d$ chhod dena. Poore 3-D wale har test mein ye chalta hai aur phir sapaat parking lot ko mirror image bana deta hai.

**Jodi, chhaant, fit; aur hamesha poochho ki rotation sach mein rotation hai ya nahi.**
