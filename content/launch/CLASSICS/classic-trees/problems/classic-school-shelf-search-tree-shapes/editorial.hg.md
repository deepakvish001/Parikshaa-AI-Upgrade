## Samasya

**Wo search trees gino jinme books 1 se n hain.**

```text
Input   Output
4       14
```

4 books me top chuno. Top 1 ke right me 3 books bachti hain, jo 5 trees banati hain. Top 2 aur 3 me sides 1 aur 2 books ki hain, har ek se 2 trees. Top 4 se 5. Kul 14.

## Samasya samjho

- Top book baaki ko left me chhote aur right me bade numbers me baant deti hai.
- Sirf side ka size matter karta hai.

> **Note:** Khaali side ek tareeka gini jaati hai, to guna sahi chalta hai.

## Hal tak pahuncho

### Example 1: teen books

3 books me top 1 ke left me 0 aur right me 2 hain: 1 guna 2 = 2. Top 2 ke dono side ek ek: 1 guna 1 = 1. Top 3 phir 2 deta hai. Total 5 hai.

**Kyun ye example?** Isse dikhta hai ki dono sides alag alag chuni jaati hain, isliye unki ginti guna hoti hai.

### Brute force

Closed formula beech wale binomial coefficient ko n + 1 se divide karta hai. Exact integers se sahi hai, par numbers me hazaaron digits hote hain.

### Optimal

`ways[s]` yaani `s` books ke trees. `ways[0]` 1 hai. Har size ke liye left me `l` books ki har sankhya try karo; right me `s - 1 - l` bachti hain. `ways[l] * ways[s - 1 - l]` jodo aur har baar modulo lo. n = 3000 ke liye ye karib 45 lakh steps hain. Product ke liye 64-bit numbers lo.

## Code likho

Input padho, `countShapes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-school-shelf-search-tr-run]]

Time complexity O(n^2) hai aur extra space O(n) hai.

Aam galti: books daalne ke orders gin lena, ya bina results save kiye recursion karna.

**Root fix karo, aur dono sides usi sawaal ki chhoti copies ban jaati hain.**
