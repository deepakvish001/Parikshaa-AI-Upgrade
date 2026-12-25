## Samasya

**1 se n tak ke wo x gino jinme x aur k guna x ko barabar syahi lagti hai.**

```text
Input                 Output
80 7                  5
6 2 5 5 4 5 6 3 7 6
```

`k = 7` par sirf tickets 23, 25, 53, 59 aur 68 ko unke counterfoil jitni syahi lagti hai, isliye jawab 5 hai.

## Samasya samjho

- `w[d]` ek chhape hue digit `d` ki syahi hai.
- Counterfoil ticket se do digit tak lamba ho sakta hai.
- Number ke andar ke zero chhapte hain. Leading zeros nahi.

> **Note:** `k * x` ke digits ones ki taraf se nikalte hain, isliye x ke digits bhi usi order me chunne padte hain.

## Hal tak pahuncho

### Example 1: ek chhota multiplication

x = 47 aur k = 3 lo. Pehle 3 · 7 = 21: 1 likho, carry 2. Phir 3 · 4 + 2 = 14: 4 likho, carry 1. x yahan khatam, to carry se 1 chhapta hai. Counterfoil 141 hai.

**Kyun ye example?** Isme digits ke beech ka carry bhi dikhta hai aur x ke upar ka extra digit bhi.

### Brute force

Har ticket test karo. n 10^18 ke paas ho to arbon saal lagenge.

### Optimal

x ke digits ones ki taraf se chuno. State me carry rakho jo k se chhota hai, syahi ka fark jo lagbhag 200 ke andar rehta hai, aur ek flag ki chuni hui ending n ki ending se badi hai. Naya upar wala digit flag tay karta hai, jab tak wo n ke digit ke barabar na ho. Number band karne ke liye non-zero top digit lo aur bache carry ki syahi jodo. Agar number n jitna lamba hai to flag band hona chahiye.

## Code likho

Input padho, `countSameInk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lottery-counterfoil-needs-same-run]]

Time complexity O(L² · k · 100), L is the number of digits of n hai aur extra space O(L · k · 10) hai.

Aam galti: x ko n ki length tak zero se bharna. Un zero ki syahi gini jaati hai jabki wo chhapte hi nahi.

**Multiplication digit DP ki disha tay karta hai: ones se shuru karo.**
