## Samasya

**Mentor tree me neeche jaati sabse lambi line batao jisme medals strictly badhte hon, aur kitne students use khatam kar sakte hain.**

```text
Input         Output
6             3 1
5 7 3 9 4 6
1 1 2 3 3
```

Sample 1 me students 1, 2, 4 ke medals 5, 7, 9 badhte hain. Kisi aur chain me 3 badhte students nahi hain.

## Samasya samjho

- Line hamesha mentor links par chalti hai, ek-ek kadam.
- Wo kahin se bhi shuru ho sakti hai, sirf captain se nahi.
- Barabar medals line tod dete hain.

> **Note:** Sabse lambi line ke peeche wale students gino, lines ya members nahi. Har student ka aage ka ek hi raasta hai, to har koi zyada se zyada ek longest line khatam karta hai.

## Hal tak pahuncho

### Example 1: line jo dobara shuru hoti hai

Medals 8, 2, 5, 6 lo, jahan har student ka mentor usse pehle wala hai. Student 1 ki line 1. Student 2 ke medals kam hain, to 1. Student 3 ko 2 milta hai aur student 4 ko 3. Jawab 3 1.

**Kyun ye example?** Best line me captain hai hi nahi.

### Brute force

Har student se aage chalo jab tak medals ghatein. 100000 students ki ek lambi chain me ye karib 5 billion steps leta hai.

### Optimal

Student `i` par khatam hone wali line sirf uske mentor se ho kar ja sakti hai. Agar `a_i` mentor ke medals se bada hai, to wo mentor ki best line plus ek hai, warna sirf `i`. Mentor ka number chhota hai, to 2 se n tak ek pass me har value taiyaar milti hai. Maximum lo aur gino ki wo kitni baar aaya.

## Code likho

Input padho, `risingLine` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hostel-mentor-line-rising-meda-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: medals na badhne par bhi length neeche le jaana, ya sirf captain se shuru hone wali lines rakhna.

**Tree me neeche jaati chain parent ke jawab se ek-ek kadam banti hai.**
