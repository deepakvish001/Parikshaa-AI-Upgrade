## Samasya

**Lamps ki har range ke liye batao ki sab se roshan point harbour se kitni door ho sakta hai.**

```text
Input   Output
2 2     6.000000000
3 0     4.800000000
0 4
1 1
1 2
```

Doori 3 wala ek lamp 6 deta hai. Dono lamps ke saath hull ek segment hai jo harbour se 2.4 door hai, to jawab 4.8 hai.

## Samasya samjho

- Lamp `c` point `p` ko tabhi roshan karta hai jab `|p|² ≤ 2·(p · c)`.
- Unit direction `u` me saare lamps ki roshni `2 · min(u · c)` par khatam hoti hai.
- Agar kisi direction me ye sab positive nahi, to jawab 0 hai.

> **Note:** To humein sabse bade minimum wali direction chahiye. Wo sabse bada minimum centres ke convex hull ki doori ke barabar hai: sabse paas wala hull point `h`, `u = h/|h|` deta hai, aur har lamp me `u · c ≥ |h|` hota hai.

## Hal tak pahuncho

### Example 1: harbour ke ek taraf teen lamps

Lamps (4, 3), (4, -5) aur (7, 1) par hain. Hull ki ek side line x = 4 par hai, aur sabse paas wala point (4, 0) usi par hai. To jawab 8 hai. Koi akela lamp itna paas nahi hai.

**Kyun ye example?** Closest point hull ki side ke beech me hai, isliye sirf lamps dekhna galat hota.

### Brute force

Har raat chune hue lamps ka hull banao. Ye 40000 lamps guna 10000 raatein hai.

### Optimal

Segment tree ke har node ka hull rakho. Phir kisi direction me range ka extreme lamp kuch hulls me binary search se milta hai. Ek lamp se shuru karo. Current point ya segment ke aage, harbour ki taraf extreme lamp poochho. Aur aage kuch nahi to ruk jao. Warna naye triangle ke sabse paas wale do points rakho, ya triangle me harbour ho to jawab 0. Saare tests exact integers me hain.

## Code likho

Input padho, `farthestSpots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lamps-whose-light-ends-at-harb-run]]

Time complexity O((n + q · k · log n) · log n), k is the number of rounds of the closest-point search, small in practice hai aur extra space O(n log n) hai.

Aam galti: alag-alag tree nodes ke jawab me se best lena. Ek side do nodes ko jod sakti hai.

**Dot products ke minimum ka maximum, hull tak ki doori hai.**
