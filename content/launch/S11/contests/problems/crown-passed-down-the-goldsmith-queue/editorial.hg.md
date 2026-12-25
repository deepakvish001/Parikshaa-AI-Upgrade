## Samasya

**Dono seemaon ko maante hue sabse bhaari route dhoondho, aise routes gino, aur un sab me shaamil sunaar gino.**

```text
Input     Output
4         12 1 3
5 2 0 3
6 3 1 4
5 4 5 3
7 1 2 5
```

Sunaar 2, sunaar 1 ke baad aata hai, aur sunaar 4, sunaar 2 ke baad, total 12. Sunaar 3 se jaane par 11 milta hai, to best route ek hi hai aur uske teeno sunaar zaroori hain.

## Samasya samjho

- Route line ka kram rakhta hai, par logon ko chhod sakta hai.
- Har hand-over dene wale ke `r` aur lene wale ke `d` par tika hai.
- `v` positive hai, isliye route badhane se wazan hamesha badhta hai.

> **Note:** Teen shartein ek saath hain: line me pehle, skill ek range ke andar, aur pahunch kaafi door tak.

## Hal tak pahuncho

### Example 1: har skill ka ek hi record kyun kaafi nahi

Skills 4, 4, 8 lo, pehle do sunaaron ka kaam 9 aur 2, aur unki pahunch 0 aur 5. Teesre sunaar ko ameer pehla mukut nahi de sakta, par gareeb doosra de sakta hai, to route ko 2 aur teesre ka apna kaam milta hai.

**Kyun ye example?** Isse dikhta hai ki ek hi skill ke kai purane records kaam ke rehte hain, kyunki unki pahunch alag hai.

### Brute force

Har sunaar ko har pehle wale se milao. Ye lagbhag 800 million jodiyan hain.

### Optimal

Har sunaar par khatam hone wala best total aur uske tareeke rakho. Use pehle wale i chahiye jinka skill `s - d` se `s` tak ho aur `s_i + r_i ≥ s` ho. Skills par segment tree banao. Har node me uske sunaaron ki pahunch sorted rakho, aur us list par Fenwick tree jo kam se kam `s` pahunch walon me sabse bada total aur judi hui ginti de. Skill range ko dhakne wale nodes se poochho, phir nayi value uske skill ke raaste par rakho. Sunaar line ke kram me aate hain, isliye andar sirf pehle wale hote hain. Line par divide and conquer aur skill par sweep bhi chalta hai. Zaroori sunaaron ke liye wahi DP mirror ki hui line par chalao, jisse har sunaar se shuru hone wala best total milta hai. Dono totals minus apna `v` jawab de to sunaar best route par hai, aur wo grams ki ek range dhakta hai. Ek route ki ranges poore total ko bina gap ke bharti hain, isliye sunaar tabhi zaroori hai jab koi doosri range na takraye.

## Code likho

Input padho, `bestCrown` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crown-passed-down-the-goldsmit-run]]

Time complexity O(n log² n) hai aur extra space O(n log n) hai.

Aam galti: sirf isliye sunaar ko zaroori maanna ki kisi aur ka total utna nahi, jabki badi range uski range se takra sakti hai.

**Ek shart processing ke kram se, ek bahari tree se, ek andar wale tree se poori hoti hai.**
