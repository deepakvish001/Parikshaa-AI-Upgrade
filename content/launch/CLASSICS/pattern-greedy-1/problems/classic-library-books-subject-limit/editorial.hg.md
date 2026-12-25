## Samasya

**Zyada se zyada m kitaabein, ek subject ki zyada se zyada c, sabse bade total score ke saath khareedo.**

```text
Input       Output
5 4 2       22
9 8 7 5 4
2 2 2 1 2
```

Score ke kram me 9 aur 8 subject 2 se khareede jaate hain. Score 7 bhi subject 2 ka hai, jo ab bhar gaya hai, to wo chhoot jaata hai. Score 5 khareeda jaata hai, score 4 chhoot jaata hai, aur total 22 hai, ek jagah khaali rehti hai.

## Samasya samjho

- `values[i]` aur `labels[i]` ek hi kitaab ke bare me hain.
- Dono limits upar ki limits hain, isliye `m` se kam kitaabein khareedna bhi theek hai.
- Subject number `10^6` tak ja sakta hai, to ginti map me rakho, seedhe array me nahi.

> **Note:** Saare score positive hain. Isliye jab bhi kitaab allowed ho, use khareedne se fayda hi hota hai.

## Hal tak pahuncho

### Example 1: beech me ek bhara hua subject

`m = 3`, `c = 1`, scores 20, 18, 11, 6 aur subjects 4, 4, 5, 6 lo. 20 khareedo. 18 chhodo, kyunki subject 4 bhar gaya. 11 lo, phir 6. Total 37 hai. Teen sabse bade score lekar galat wali hataane par sirf 31 milta.

**Kyun ye example?** Chhooti hui kitaab do khareedi kitaabon ke beech me hai, isliye uski jagah kisi baad wali kitaab ko milni chahiye.

### Brute force

Kitaabon ka har set aazmao aur dono limits check karo. Aise 2 ki power n set hain, 50000 kitaabon ke liye namumkin.

### Optimal

Sabse bade score se neeche ki taraf kitaabein lo. Subject me `c` se kam kitaabein hon to khareedo, aur `m` par ruko. Ye safe hai: maan lo kisi best shelf me hamari pehli kitaab nahi hai. Ya to usme usi subject ki koi chhoti kitaab hai, ya koi chhoti kitaab hataayi ja sakti hai. Dono me total girta nahi. Sorting `O(n log n)` leti hai.

## Code likho

Input padho, `bestTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-library-books-subject-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: subject limit lagane se pehle list ko top `m` par kaat dena, ya total 32 bits me rakhna.

**Jab limits sirf rokti hain, to sabse keemti item pehle aazmao aur jo fit na ho use chhodo.**
