## Samasya

**Teen alag players ka wo total batao jo target ke sabse paas ho.**

```text
Input         Output
5 10          9
12 -4 8 1 3
```

`-4`, `1` aur `12` wale players se 9 milta hai, jo 10 se 1 door hai. Theek 10 wala koi total nahi hai, aur sabse paas walon me 9 sabse chhota hai.

## Samasya samjho

- Teen alag players matlab teen alag jagahein, chahe scores barabar hon.
- Scores aur target negative bhi ho sakte hain.
- Total 3 billion tak ja sakta hai, to 32-bit integer me nahi aata.

> **Note:** Nazdiki barabar ho to chhota total jeetta hai.

## Hal tak pahuncho

### Example 1: ek chhoti sorted row

Scores `1, 4, 5, 9` aur target 16 lo. 1 fix karo: 4 aur 9 se 14 milta hai, to left aage. Phir 5 aur 9 se 15, ab tak ka best. 4 fix karo: 5 aur 9 se 18, jo 2 door hai. Jawab 15 hi rehta hai.

**Kyun ye example?** Best total pehle fix kiye score se aata hai aur baad wala total zyada door hai. Isliye best yaad rakhna hai, aakhri nahi.

### Brute force

Teen ke saare groups try karo. 2000 players par ye karib 1.3 billion groups hain, ek second ke liye bahut slow.

### Optimal

Scores sort karo. Score `i` fix karo, `lo` uske theek baad aur `hi` end par rakho. Total target se kam ho to is `lo` ke saath chhote `hi` wale saare pairs aur bhi kam honge, to `lo` badhao. Warna `hi` ghatao. Har fix kiye score par ek pass, to kul O(n^2).

## Code likho

Input padho, `closestTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-three-picks-near-targe-run]]

Time complexity O(n^2) hai aur extra space O(n) hai.

Aam galti: 32-bit me jodna, ya barabari me pehla total rakhna.

**Sort karne se ek comparison pairs ki poori row hata deta hai.**
