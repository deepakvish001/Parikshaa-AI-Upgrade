## Samasya

**Har paani ke level ke liye pehla aur aakhri pole batao jiska lamp paani se ooncha hai.**

```text
Input         Output
6 2           2 4
2 5 9 7 4 1   0 0
4 9
```

Oonchaiyan 2, 5, 9, 7, 4, 1 hain. Level 4 ke upar 5, 9 aur 7 hain, to jawab 2 4 hai. 9 ke upar kuch nahi, to doosra jawab 0 0 hai.

## Samasya samjho

- Oonchaiyan strictly upar jaati hain, ek sabse oonche pole tak, phir strictly neeche.
- Theek paani ke level par jo lamp hai wo sookha nahi.
- Sookhe poles ek hi block me hote hain, to do numbers kaafi hain.

> **Note:** Koi bhi side khaali ho sakti hai: road sirf chadh sakti hai ya sirf utar sakti hai.

## Hal tak pahuncho

### Example 1: lambi left side wali pahadi

Oonchaiyan 1, 3, 4, 6, 8, 2 aur level 3 lo. Sabse ooncha pole position 5 par hai. Badhte side me 3 se upar pehli oonchai 4 hai, position 3 par. Peak ke baad sirf 2 hai, jo 3 se upar nahi, to block position 5 par khatam.

**Kyun ye example?** Dono sides ki lambai alag hai, to ek side ko mirror karne se galat sira milta hai.

### Brute force

Har level ke liye saare poles dekho, ya dono siron se pehle sookhe pole tak chalo. Paani ooncha ho to ye walk lagbhag poori road naapti hai: 80000 poles aur 80000 levels par lagbhag 6·10^9 steps.

### Optimal

Sabse ooncha pole ek hi baar dhoondho: agar `heights[mid] < heights[mid + 1]` to peak `mid` ke right me hai, warna `mid` par ya left me. Peak tak array badhta hai, to `w` se upar pehli oonchai lower-bound search se milti hai. Peak se aage ghatta hai, to `w` se upar aakhri oonchai dhoondho. Peak bhi `w` se upar na ho to `0 0`.

## Code likho

Input padho, `dryPoles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:poles-above-flood-on-hill-run]]

Time complexity O((q + 1) log n) hai aur extra space O(1) hai.

Aam galti: sirf ek side search karke doosri par copy karna, ya `>=` likhna jab lamp strictly ooncha hona chahiye.

**Jo array ek hi baar disha badalta hai wo do sorted arrays hain.**
