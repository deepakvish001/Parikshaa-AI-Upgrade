## Samasya

**Dono goal lists se saare matches ke points jodo.**

```text
Input     Output
4         7
2 1 0 4
1 1 3 2
```

Match 1 me 2 aur 1 goals hain, jeet ke 3 points. Match 2 me 1 aur 1 hain, 1 point. Match 3 haar hai aur match 4 jeet, to total 7 hai.

## Samasya samjho

- `our[i]` aur `their[i]` ek hi match ke dono scores hain.
- Sirf comparison matter karta hai, fark kitna bada hai wo nahi.
- Jawab 0 se `3n` ke beech hota hai.

> **Note:** Das goals se jeetne par bhi utne hi 3 points milte hain jitne ek goal se.

## Hal tak pahuncho

### Example 1: teen kareebi match

Scores 1 aur 0, 2 aur 2, 0 aur 4 hain. Pehle se 3, doosre se 1, teesre se 0 milta hai. Total 4 hai.

**Kyun ye example?** Isme har tarah ka result ek baar hai, to code ki har branch chalti hai.

### Brute force

Ek loop me jeet gino aur doosre me draw, phir 3 guna jeet me draw jodo. Jawab wahi aata hai, bas code zyada hai.

### Optimal

Index par ek baar loop chalao. Tumhare goals zyada hon to 3 jodo. Nahi to barabar hon to 1 jodo. Warna kuch nahi.

## Code likho

Input padho, `seasonPoints` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:football-season-points-from-go-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: jeet ke liye `>=` likhna, jisse har draw ko 3 points mil jaate hain.

**Parallel arrays ek hi index se padhe jaate hain.**
