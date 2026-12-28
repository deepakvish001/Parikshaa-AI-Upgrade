## Samasya

**4 matches ke samples kram mein aazmao, saare matches se vote lo, kaafi samples ho jaayen to ruko, aur voters par dobara fit karo.**

```text
Input               Output
1                   2 5 5 5
6 6 2 0.5 10 0.05   12.000000 8.000000
0 0 5 1             5.000000 -4.000000
10 0 15 1
10 10 15 11
0 10 5 11
20 5 25 6
5 20 50 1
0 1 2 5
0 1 2 3
1 2 3 4
3 0 1 2
0 2 4 3
4 3 2 1
7 7
0 -5
```

6 mein se 5 matches sehmat hain. 5 samples ke baad sirf kharab samples dekhne ka chance 0.0372 hai, allowed 0.05 se kam.

## Samasya samjho

- Saare matches par least-squares fit ko 1 bada jhooth bigaad deta; votes sirf ye ginte hain ki kaun paas hai.
- Chhoda hua sample bhi sample hai: wo $i$ koshishon mein se ek kharch karta hai.
- $c > 0$ ka matlab hai ki spot camera ke saamne hai.

> **Note:** Power 4 sample ka size hai. Jis model ko sirf 2 matches chahiye use saaf sample bahut jaldi milta.

## Hal tak pahuncho

### Example 1: aadhe matches jhooth

$w = 0.5$ par sample 0.0625 chance se saaf hota hai. 0.05 ke miss ke liye $0.9375^i \le 0.05$ chahiye, yaani 47 samples. $w = 0.8$ par ye 6 hai.

**Kyun ye example?** Isse dikhta hai ki pehla achha sample kaam ko itna kam kyun kar deta hai.

### Brute force

Har sample ke liye 8 equations hal karo aur matches par loop chalao. Sample aur match ki 20 million jodiyon par saada Python bahut dheema hai.

### Optimal

Chauthe spot ko pehle teen ke sum ki tarah likho. Uske weights har photo mein areas $D$ ke quotients hain, aur unka ratio bina equations hal kiye matrix de deta hai. Samples ke blocks ek saath nikaalo, phir votes kram mein padho, taaki rukne ka niyam unhe ek ek karke dekhe.

## Code likho

Input padho, `elect_matrix` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(i · n) for i samples looked at hai aur extra space O(n) hai.

Aam galti: Sirf doori jaanchna. Matrix camera ke peeche ke spots ki bhi tasveer deti hai, aur wo theek kisi match par gir sakti hai.

**Kuch matches prastaav dein, saare matches vote dein, aur votes batayein ki kab rukna hai.**
