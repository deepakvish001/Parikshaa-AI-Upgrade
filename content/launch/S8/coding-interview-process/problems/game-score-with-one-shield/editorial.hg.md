## Samasya

**Har match ke baad wahan khatam hone wali best streak batao, ek optional shield ke saath.**

```text
Input         Output
5 2           4 2 5 10 9
4 -9 3 5 -1
```

Match 1 par 4. Match 2 par shield 7 points bachati hai, to streak 2 hai. Match 3 me 3 aur match 4 me 5 judte hain, to 10. Match 5 se 1 kam hota hai.

## Samasya samjho

- Streak me abhi khela gaya match hona hi chahiye.
- Shield poore match ko `-fee` se badal deti hai; acche match ko kharab bhi kar sakti hai, isliye faayda ho tabhi lagao.
- Pehle print hua output kabhi nahi badalta.

> **Note:** Interviewer ise follow-up ki tarah poochte hain: data stream hai aur poora nahi rakh sakte. Batao ki kaunse thode se numbers kaafi hain aur kyun.

## Hal tak pahuncho

### Example 1: ek fee jo kabhi bekaar, kabhi kaam ki

Scores lo 6, -3, -10 aur fee 4. Pehle match ke baad panel 6 dikhata hai. Doosre ke baad plain 3 hai aur shield se 6 - 4 = 2 banta, to 3 dikhta hai. Teesre ke baad plain -7 hai, par -10 par shield lagane se 3 - 4 = -1 milta hai, jabki purana shield wala sum 2 - 10 = -8 hai. Panel -1 dikhata hai.

**Kyun ye example?** Shield ek haar par kaam ki hai aur doosri par nahi.

### Brute force

Har match ke liye har start try karo aur sum ke saath sabse kharab match rakho. 50000 matches ke liye ye karib 1.25 billion steps hai.

### Optimal

`plain` rakho, yaani bina shield wali best streak, aur `shielded`, shield wali best. Naya score `plain` ko aage badhata hai ya nayi streak shuru karta hai. `shielded` ya to purani value me score jodta hai, ya purane `plain` ke baad (ya khaali ke baad) isi match par shield lagata hai. Bada wala dikhao. Sirf do numbers rakhne padte hain.

## Code likho

Input padho, `bestStreaks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:game-score-with-one-shield-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: nayi shielded value ko update ho chuke `plain` se banana, ya 32-bit sums use karna.

**Ek optional power matlab ek extra state.**
