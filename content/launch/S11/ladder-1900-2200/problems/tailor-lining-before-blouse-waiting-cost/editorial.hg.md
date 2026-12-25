## Samasya

**Zaroori kram maante hue jobs ko lagao taaki weighted finish times ka jod sabse kam ho.**

```text
Input    Output
4        57
1 5 0
1 10 1
2 4 0
4 2 0
```

Job 2 bahut keemti hai, isliye job 1 aur 2 ek block bante hain jo pehle jaata hai.

## Samasya samjho

- `p[i] = 0` matlab job kabhi bhi shuru ho sakti hai.
- Har finish time gina jaata hai, to lambi job baad wali sab jobs ko peeche karti hai.
- Har job ke aage zyada se zyada ek job hai, to niyam ek forest banate hain.

> **Note:** Sabse achhi ready job chunna kaafi nahi, kyunki kamzor job ek shandaar job ko rok sakti hai.

## Hal tak pahuncho

### Example 1: bekaar job ke peeche chamakdaar job

Job A (10 minute, weight 1), A ke baad B (1 minute, weight 100) aur C (5 minute, weight 30) lo. A B C se 10 + 1100 + 480 = 1590. C A B se 150 + 15 + 1600 = 1765.

**Kyun ye example?** Sabse achhi ready job C hai, par use pehle lena bura hai.

### Brute force

Poori hui jobs ke set par DP me 2^n states hain, bas 20 jobs tak theek.

### Optimal

Sabse bade W/T wala block lo. Uska ek parent block (ya shuruaat) hai. Exchange argument se ek best kram hai jisme wo parent ke turant baad aata hai, to jodo: `T[parent] · W[block]` add karo, phir T aur W jodo. Blocks max-heap me rakho, purani entries chhodo, aur union-find se job ka block nikaalo.

## Code likho

Input padho, `minWaiting` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:tailor-lining-before-blouse-wa-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf ready jobs me se chunna, ya poore subtree ka ratio lagana.

**Sabse achha item band ho, to use chunne ke bajaye uske taale se chipka do.**
