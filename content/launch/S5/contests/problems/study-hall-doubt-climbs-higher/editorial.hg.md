## Samasya

**Har seat ke liye batao ki sawaalon ki chain kahan khatam hoti hai.**

```text
Input             Output
8                 4 4 4 4 4 4 8 8
6 2 3 8 4 1 3 8
```

Seats 4 aur 8 ke marks sabse zyada hain. Seats 1 se 6 seat 4 tak pahunchti hain, aur seat 7 ke theek bagal me seat 8 hai.

## Samasya samjho

- Sawaal hamesha strictly zyada marks ki taraf jaata hai, to chain kabhi ghoom kar wapas nahi aati.
- Har chain sabse zyada marks wale student par khatam hoti hai, par zaroori nahi ki sabse paas wale par.
- Tie ka niyam tabhi lagta hai jab dono taraf barabar doori ho.

> **Note:** Doubt aage badhana matlab pointers follow karna. Pehle pointers nikaalo, phir har ek ko sirf ek baar follow karo.

## Hal tak pahuncho

### Example 1: ek chadhti hui row

Marks 2, 3, 5, 9 lo. Seat 1 seat 2 se, seat 2 seat 3 se, aur seat 3 seat 4 se poochti hai. Upar se bharo: seat 4 ko 4 milta hai, seat 3 wahi 4 copy karti hai, phir seat 2 aur seat 1 bhi.

**Kyun ye example?** Ek lambi chain wahi case hai jisme har seat se dobara chalna sabse mehenga padta hai.

### Brute force

Ek-ek seat door tak zyada marks wala dhoondho, wahan jao aur dohrao. 100000 students par arbon steps lagte hain.

### Optimal

Ghatte marks wala stack ek pass me left ki sabse paas wali strictly oonchi seat deta hai, aur doosre sire se doosra pass right wali. Dono me se doori, phir marks, phir left se chuno. Seats ko marks ke hisaab se bade se chhote sort karo. Jiske upar koi nahi, wo khud solver hai. Baaki har seat us seat ka solver copy karti hai jisse wo poochti hai; uske marks zyada hain, isliye wo pehle hi bhari ja chuki hai.

## Code likho

Input padho, `doubtSolvers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:study-hall-doubt-climbs-higher-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: har doubt ko seedha sabse paas wale topper ke paas bhej dena. Chain ek-ek kadam chalti hai aur kisi doosre topper par khatam ho sakti hai.

**Jab har pointer badi value ki taraf jaata ho, to jawab bade se chhote kram me bharo.**
