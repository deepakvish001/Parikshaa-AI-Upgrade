## Samasya

**Saved versions ko round dar round rate karo aur batao ki har round ke baad champion kaun hai.**

```text
Input      Output
1          1000.575011 1010.000000 999.424989
3 2 20 8   1 1
1 1
1 0 2
2 0 0
```

Version 1, version 0 ko haraata hai aur usse 20 points upar hai, gate ke 8 se zyada. Version 2 1010 par judta hai aur version 0 se haarta hai, isliye wo champion nahi banta.

## Samasya samjho

- Naya version us pal ki champion rating se shuru karta hai, 1000 se nahi.
- Round ka har game round ki shuruaat ki ratings padhta hai.
- Gate round ke baad ki dono ratings compare karta hai.

> **Note:** Gate training ko bachata hai. Jo naya version kismat se do games jeet gaya, use baad ke sab versions ka teacher nahi banna chahiye.

## Hal tak pahuncho

### Example 1: teen games wali ek raat

K 20 hai aur sab 1000 par hain, isliye har jagah 0.5 ki ummeed hai. Version 1 version 0 ko do baar haraata hai aur ek baar draw karta hai. Uske badlaav 10, 10 aur 0 hain. Wo 1020 par rukta hai aur version 0 980 par: 40 ka farq.

**Kyun ye example?** Doosri jeet ko bhi pehli jitna ginna hai, chahe dono rows mein wahi do versions hon.

### Brute force

Har round ke liye ratings ki copy banao aur games par Python loop chalao. Ye sahi hai, aur 50,000 games ke liye kaafi tez bhi; arrays ke saath ek round kuch hi lines mein ho jaata hai.

### Optimal

Dono taraf ki purani ratings do arrays mein padho aur ek hi formula se expected scores nikalo. Har game ka badlaav `K * (s - E)` hai. Badlaavon ko weighted count se version ke hisaab se jodo, ek baar `a` ke liye aur ek baar minus ke saath `b` ke liye. Phir nayi ratings se gate dekho.

## Code likho

Input padho, `climb_ladder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + V^2) hai aur extra space O(n + V) hai.

Aam galti: `R[a] += change` likhna. NumPy `R[a]` ko ek hi baar padhta hai, isliye ek version ke paanch games mein se sirf ek bachta hai.

**Ratings ko rok do, saare badlaav jama karo, phir har ek ko jodo.**
