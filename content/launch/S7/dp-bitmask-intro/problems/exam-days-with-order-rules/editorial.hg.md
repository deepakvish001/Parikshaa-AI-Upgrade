## Samasya

**Har din ek paper rakho, order ke niyam maano, aur sabse bada kul score lo.**

```text
Input   Output
3 1     16
5 1 1
9 8 2
6 6 3
1 2
```

Paper 1 ko paper 2 se pehle aana hai. Order 1, 2, 3 ka score 5 + 8 + 3 = 16 hai, jo baaki do sahi order se zyada hai.

## Samasya samjho

- Scores ki line `p` paper `p` ki hai, har din ke liye ek number.
- Niyam `a b` ka matlab paper `a` ko paper `b` se pehle ka din milta hai.
- Agar niyam gol chakkar banate hain, to jawab `-1` hai.

> **Note:** Agle paper ka din ab tak ho chuke papers ki ginti hai.

## Hal tak pahuncho

### Example 1: ek niyam jo best chunaav badal deta hai

2 papers lo jisme paper 1 ke scores 2 aur 7 hain, aur paper 2 ke 8 aur 1. Bina niyam ke paper 2 pehle rakhne se 8 + 7 = 15 milta hai. Niyam "1 pehle 2 se" ke saath ek hi order bachta hai, jo 2 + 1 = 3 deta hai.

**Kyun ye example?** Isme dikhta hai ki ek hi niyam jawab kitna badal deta hai, isliye papers aur dinon ki saadi matching kaafi nahi.

### Brute force

Har order aazmao aur saare niyam check karo. Satrah papers ke karib 355 trillion order hain.

### Optimal

`dp[mask]` ko best score maano jab `mask` wale papers pehle dinon me hain. Paper `p` agla ho sakta hai agar wo `mask` me nahi aur `before[p]` poora `mask` me hai. Uska din `popcount(mask)` hai. Niyam todne wale set kabhi bante hi nahi, to poora set na bane to `-1` print karo.

## Code likho

Input padho, `bestTimetable` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:exam-days-with-order-rules-run]]

Time complexity O(2^n · n + m) hai aur extra space O(2^n) hai.

Aam galti: har din ke liye sabse achha allowed paper uthana. Isse kisi doosre paper ko bahut kharab din mil sakta hai.

**Order ka niyam rakhe hue set par ek bit test ban jaata hai.**
