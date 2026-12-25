## Samasya

**Kitaab rakhne tak ke expected minutes nikalo.**

```text
Input   Output
4       10
1 2
2 3
2 4
0 0
0 0
50 0
20 30
```

Chaar aisles ke chaar equations haath se solve ho sakte hain: leaves aisle 2 ke through likhe jaate hain, phir aisle 2 aur desk se 9 aur 10 milta hai.

## Samasya samjho

- `x[v]` kaam khatam karta hai, `y[v]` use aisle 1 bhejta hai, baaki time wo random raasta leta hai.
- Har nateeje me ek minute lagta hai, aakhri me bhi.
- Jawab prime modulo residue ke roop me print hota hai.

> **Note:** Raaste ek tree banate hain, aur lambi chhalang sirf root par hai. Isliye ek extra unknown kaafi hai.

## Hal tak pahuncho

### Example 1: ek padosi wali desk

Do aisles lo, desk par x = 0 aur y = 0, doosri par x = 50 aur y = 0. Equations E1 = 1 + E2 aur E2 = 1 + E1/2 hain. Pehla doosre me rakho: E2 = 1.5 + E2/2, to E2 = 3 aur E1 = 4.

**Kyun ye example?** Isse ek aisle ko padosi ke through likhne aur phir solve karne ka step dikhta hai.

### Brute force

Saari aisles par ek saath Gaussian elimination n cube hai, 40000 aisles ke liye lagbhag 64 trillion steps.

### Optimal

Maan lo `E[v]` `v` se expected time hai. Tab `E[v] = 1 + y E[1] + (w/d) sum E[u]`, jahan `w` chalne ka chance aur `d` raaston ki ginti hai. Desk par root karo. Leaf `E[v]` ko parent aur `E[1]` se deta hai. Agar har child `P E[v] + Q + R E[1]` likha ho, to unhe rakhkar aur `1 - (w/d) sum P` se divide karke `E[v]` usi shape me aata hai. Root ka parent nahi, to `E[1]` ka ek equation bachta hai. Har step seedha elimination hai, to result exact hai.

## Code likho

Input padho, `libraryMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-library-intern-lost-book-run]]

Time complexity O(n log P) hai aur extra space O(n) hai.

Aam galti: ye bhoolna ki child wapas parent me aata hai, jisse `E[v]` ke aage ka factor badalta hai.

**Tree par leaves se eliminate karo aur root ki value ko symbol rakho.**
