## Samasya

**Har fare limit ke liye un partner pairs ko gino jo limit ke andar wale links se jude hain.**

```text
Input     Output
4 3 2     3 1
1 1 2 2
1 2 2 3
1 2 5
2 3 4
3 4 9
9 4
```

Limit 9 par pairs (1,2), (2,3) aur (3,4) partners bhi hain aur jude bhi. Limit 4 par sirf libraries 2 aur 3 judi hain.

## Samasya samjho

- Limit `t` ke liye link tab chalta hai jab `w ≤ t`.
- Partners ka subject, language ya dono same hote hain, aur pair ek hi baar ginte hain.
- Jawab input me limits ke order me likhne hain.

> **Note:** Badi limit me chhoti limit ke saare links rehte hain. Isliye groups sirf badhte hain.

## Hal tak pahuncho

### Example 1: ek line me teen libraries

Libraries (subject, language) = (5,1), (5,2), (7,2) lo, aur links 1-2 fare 3 aur 2-3 fare 8. Limit 3 par pair (1,2) ka subject same hai, to count 1. Limit 8 par library 3, group {1,2} se milti hai: language 2 sirf library 2 se match hoti hai, to count 2.

**Kyun ye example?** Ek pair subject se milta hai aur doosra language se, to dono counters zaroori hain.

### Brute force

Har limit ke liye network me dobara search karo aur har group ke har pair ko check karo. 20000 libraries aur 20000 limits par ye time limit se bahut zyada hai.

### Optimal

Limits ko badhte order me solve karo aur union-find se links fare ke kram me jodo. Do groups judne par sirf cross pairs naye hote hain. Chhote group ki har library ke liye bade group me uske subject ka count, plus language ka count, minus dono ka count jodo. Phir chhote group ko un counters me daal do. Library tabhi move hoti hai jab uska group kam se kam double ho, to kul moves lagbhag `n log n` hain.

## Code likho

Input padho, `partnerPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:partner-libraries-reachable-wi-run]]

Time complexity O((m log m) + (q log q) + n log n) hai aur extra space O(n log n + m + q) hai.

Aam galti: subject matches aur language matches jod dena aur dono me match hone wali libraries ko na ghatana.

**Links kram me jodo, sirf naye pairs gino, aur hamesha chhoti side par chalo.**
