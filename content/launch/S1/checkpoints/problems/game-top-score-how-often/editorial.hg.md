## Samasya

**Sabse bada score dhundho aur gino ki kitne players ke paas hai.**

```text
Input          Output
6              9 3
4 9 -2 9 7 9
```

Scores 4, 9, -2, 9, 7 aur 9 hain. Sabse bada 9 hai aur teen baar aata hai.

## Samasya samjho

- `n` players ki ginti hai.
- Score negative ho sakta hai.
- Doosra output number kam se kam 1 hota hai.

> **Note:** Best score kisi asli score se shuru hona chahiye, zero se nahi.

## Hal tak pahuncho

### Example 1: ek chhota round

Scores 3, 5, 5, 2, 8 lo. Best 3 aur count 1 se shuru karo. 5 bada hai, to best 5 aur count 1. Ek aur 5 se count 2. 2 se kuch nahi badalta. 8 bada hai, to best 8 aur count 1. Jawab `8 1` hai.

**Kyun ye example?** Tie ke baad top badalta hai, isliye purana count phenkna padta hai.

### Brute force

Har score list me rakho, sabse bada dhundho, phir gino. Sahi hai, par aise numbers store karta hai jo ek hi baar chahiye.

### Optimal

Pehle score ko count 1 ke saath best maano. Har agle score ko best se milao. Bada ho to wo best ban jaata hai aur count 1 se shuru hota hai. Barabar ho to count me ek jodo. Chhota ho to chhod do. Ek pass kaafi hai.

## Code likho

Input padho, `topScore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:game-top-score-how-often-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: best ko 0 se shuru karna, jo saare scores negative hone par galat jawab deta hai. Count ko restart karna bhool jaana doosri galti hai.

**Naya leader count ko dobara shuru karta hai.**
