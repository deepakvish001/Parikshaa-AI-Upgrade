## Samasya

**Chaaron rounds se ek ek margin lene ke wo tareeke gino jinka jod 0 ho.**

```text
Input   Output
2       4
1 4
2 7
-3 -8
0 -3
```

Round 1 aur 2 ke sums 3, 8, 6 aur 11 hain. Round 3 aur 4 ke sums -3, -6, -8 aur -11 hain. Har ek ko ek ulta sum milta hai, to 4 picks bante hain.

## Samasya samjho

- Ek pick chaar positions hai, har list me ek.
- Alag matches ke barabar margins alag picks banate hain.
- Ginti 10^12 tak ja sakti hai.

> **Note:** Kisi list se duplicates mat hatao. Har copy apna alag match hai.

## Hal tak pahuncho

### Example 1: dono taraf repeat hote sums

a = [1, 2], b = [1, 0], c = [-2, 0] aur d = [0, 0] lo. a+b ke sums 2, 1, 3, 2 hain, to 2 do baar aata hai. c+d ke sums -2, -2, 0, 0 hain. Har -2 ko 2 pairs milte hain, aur 0 ko koi nahi. Ginti 4 hai.

**Kyun ye example?** Dono hisson me ek sum repeat hota hai, isliye jawab do ginti ka product hai, 1 nahi.

### Brute force

Chaar nested loops har pick try karte hain. Har round me 1000 matches par ye 10^12 picks hain. Teen loops aur ek lookup ko bhi 10^9 steps chahiye.

### Optimal

Niyam ko `a + b = -(c + d)` likho. Left side me sirf das lakh values hain: har ek ko hash map me gino. Phir right side ke das lakh pairs par chalo aur zaroori number ki ginti jodo. Dono hisse n² ke hain, to poora kaam karib bees lakh steps hai.

## Code likho

Input padho, `countChoices` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-four-match-margins-zer-run]]

Time complexity O(n²) on average with a hash map, O(n² log n) with sorting hai aur extra space O(n²) hai.

Aam galti: sirf ye rakhna ki sum hai ya nahi. Tab ek hi sum wale do alag pairs ek baar gine jaate hain.

**Jab chaar choices ek equation banayein, to beech me milo: do ek taraf, do doosri taraf.**
