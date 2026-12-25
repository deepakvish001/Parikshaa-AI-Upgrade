## Samasya

**Har vendor ke liye `W` metre sadak par baaki vendors se sabse zyada fee nikalo.**

```text
Input   Output
4 6     100 95 95 100
3 50
4 60
2 40
3 45
```

Vendor 1 ya 4 hatane par jodi 2 aur 3 se 100 milte hain. 2 ya 3 hatane par jodi 1 aur 4 se 95.

## Samasya samjho

- `n` jawab ek doosre se alag hain.
- Baaki har vendor zyada se zyada ek baar chuna jaata hai.
- Sadak bharna zaroori nahi.

> **Note:** 1000 tak sawaal hain, har ek apne aap me poora knapsack.

## Hal tak pahuncho

### Example 1: ek vendor jo har achhe plan me hai

Sadak 5 aur vendors (5, 8), (2, 5), (3, 6). Pehle ke bina baaki dono fit hote hain aur 11 dete hain. Doosre ke bina best 8 hai. Teesre ke bina bhi 8.

**Kyun ye example?** Gayab vendor badalne se jeetne wala group badal jaata hai.

### Brute force

Har gayab vendor ke liye knapsack dobara chalao. Ye karib 1000 × 1000 × 5000 steps hain, bahut slow.

### Optimal

`i` hatane ke baad bache vendors wo hain jo usse pehle aur baad me hain. `before[i][c]` pehle `i` vendors se `c` metre par best fee hai, ye saari rows rakho. Phir `i` ko peeche se chalao aur baad walon ke liye ek row `after` rakho. Jawab har `c` par `before[i][c] + after[W - c]` ka sabse bada hai. Uske baad vendor `i` ko `after` me jodo. Kul kaam `n × W` ke karib teen pass hai.

## Code likho

Input padho, `bestWithout` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mela-profit-if-one-vendor-leav-run]]

Time complexity O(n · W) hai aur extra space O(n · W) hai.

Aam galti: overall best me se `fee[i]` ghata dena. Us vendor ke bina bilkul alag set jeet sakta hai.

**"Ek ko chhod do" matlab prefix aur suffix ko jodo.**
