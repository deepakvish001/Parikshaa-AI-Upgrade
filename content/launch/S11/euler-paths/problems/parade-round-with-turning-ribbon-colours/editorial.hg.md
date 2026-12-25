## Samasya

**Har lane par theek ek baar chal kar band round banao jisme har step par ribbon ka rang badle, ya batao ki nahi ho sakta.**

```text
Input   Output
7 8     YES
1 2 R   1 2 3 8 5 6 7 4
2 3 B
3 4 R
7 1 B
1 5 R
5 6 B
6 7 R
4 1 B
```

Pehle sample me chowk 1 par do red aur do blue lanes hain aur baaki har chowk par ek ek, to round maujood hai.

## Samasya samjho

- Chowk me aane aur nikalne me ek red aur ek blue lane lagti hai.
- Ye niyam aakhri lane aur pehli lane ko bhi jodta hai.
- Saari lanes judi honi chahiye, khaali chowk nahi gine jaate.

> **Note:** Yahan even degree kaafi nahi; har chowk par dono rang barabar hone chahiye.

## Hal tak pahuncho

### Example 1: ek chowk par do chhote loops

Chowk 1 par do loops lo: chowk 2 tak ek red aur ek blue lane, aur chowk 3 tak ek red aur ek blue lane. Chowk 1 par jodi banane se length 2 ke do loops mil sakte hain. Partners badalne par 2 wali red lane 3 wali blue lane se judti hai, aur dono loops chaar lanes ka ek round ban jaate hain.

**Kyun ye example?** Isse dikhta hai ki sahi jodi ko bhi kabhi repair chahiye.

### Brute force

Rang badalte rehne wale lanes ke saare order try karo. Choices exponential badhti hain.

### Optimal

Pehle har chowk par rang gino; barabar na hon to NO. Warna har red lane end ko usi chowk ke ek blue end se jodo. Ab har end ka ek partner hai, to lanes aur partners follow karne se band loops milte hain jinme rang badalte hain. Har lane ka loop disjoint set me rakho. Har chowk par agar do jodiyan alag loops me hain, to unke blue partners badal do: rang ab bhi badalte hain aur do loops ek ho jaate hain. Ek loop bache to use chalo. Warna lanes judi nahi hain.

## Code likho

Input padho, `alternatingRound` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:parade-round-with-turning-ribb-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: jodi banakar ruk jaana, ya greedy chalna aur atakne par haar maan lena jabki doosre loops ghusaye ja sakte the.

**Balance se loops milte hain, aur partners badalne se wo chipak jaate hain.**
