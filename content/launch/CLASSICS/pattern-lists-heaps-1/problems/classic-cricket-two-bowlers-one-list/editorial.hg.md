## Samasya

**Speeds ki linked list ko links badal kar, ek-do pass me sort karo.**

```text
Input               Output
8                   2 3 4 5 7 9 10 12
2 10 5 9 7 4 12 3
```

Odd places par 2, 5, 7, 12 aur even places par 10, 9, 4, 3 hain. Peeche se padho to even wale 3, 4, 9, 10 hain. Dono rising rows ko merge karne se jawab milta hai.

## Samasya samjho

- Places 1 se gine jaate hain, to head spinner ka hai.
- Dono niyam "kabhi nahi" wale hain: barabar speeds dobara aa sakti hain.
- Function ek node lautata hai, aur wo pacer ka node bhi ho sakta hai.

> **Note:** Purani list ka pehla node sorted list ka pehla node ho, ye zaroori nahi.

## Hal tak pahuncho

### Example 1: saat balls

4 9 6 8 7 5 11 lo. Odd nodes 4, 6, 7, 11 hain. Even nodes 9, 8, 5 ke kram me milte hain, aur har ek aage lagta hai, to 5, 8, 9 banta hai. Ab merge: 4, 5, 6, 7, 8, 9, phir 11 bach jaata hai.

**Kyun ye example?** Isme ginti odd hai aur dono chains ki values aapas me milti hain, to merge ki dono branches chalti hain.

### Brute force

Bachi hui sabse chhoti speed baar-baar chuno. Ye sahi hai, par 100000 balls ke liye karib 5 billion baar dekhna padta hai.

### Optimal

List me pehle se do sorted rows hain. Ek pointer `odd` se chalo. Uske baad wale node ko nikalo aur use `even_chain` ke aage lagao, phir aage badho. Aage lagane se kram ulta ho jaata hai, to `even_chain` rising hai. Ab merge: dummy node se result shuru hota hai, chhota front agla judta hai, aur aakhir me bachi chain poori jod di jaati hai. Har node ko ginti ke kuch hi baar chhua jaata hai.

## Code likho

Input padho, `sortReadings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-cricket-two-bowlers-on-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: purane head ko hi pehla node maan lena. Thake pacer ki aakhri ball sabse slow ho sakti hai.

**List sort karne se pehle dekho ki usme pehle se kaunsa order hai.**
