## Samasya

**Grid polygon ka sabse chhota poora enlargement nikaalo jiske strictly andar kam se kam m grid points hon.**

```text
Input   Output
4 20    3
0 0
2 0
2 2
0 2
```

Side 2 wale square ka twice area 8 aur border points 8 hain. k = 2 par andar (32 − 16)/2 + 1 = 9 points, k = 3 par (72 − 24)/2 + 1 = 25, isliye jawab 3.

## Samasya samjho

- Corners `(k·x, k·y)` par jaate hain, to shape wahi rehti hai.
- Sirf strictly andar wale points ginte hain.
- `m` 10^18 tak ho sakta hai.

> **Note:** Formula har simple polygon par chalta hai jiske corners grid points par hon, convex ho ya nahi.

## Hal tak pahuncho

### Example 1: sabse chhota triangle

Triangle `(0,0)`, `(1,0)`, `(0,1)` aur m = 6 lo. Twice area 1 hai aur border par 3 points. k = 4 par ginti (16 − 12)/2 + 1 = 3. k = 5 par (25 − 15)/2 + 1 = 6. Jawab 5.

**Kyun ye example?** Yahan area bahut chhota hai, to jawab m ke square root jaisa badhta hai aur ek billion paar kar sakta hai.

### Brute force

k = 1, 2, 3 aise try karo aur har baar gino. Jawab lagbhag 1.4 billion tak ho sakta hai, to ye bahut slow hai.

### Optimal

Pick's theorem kehta hai `2A = 2I + B − 2`. Bada karne par area wala term `2A·k²` aur border wala `B·k` hota hai, to `I = (2A·k² − B·k)/2 + 1`. `2A` shoelace se aur `B` har side ke gcd se nikaalo. k badhne par ginti ghatti nahi, to k par 1 se 3·10^9 tak binary search karo. Product 64 bits se bada ho sakta hai: `__int128` ya big integers lagao.

## Code likho

Input padho, `smallestScale` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rose-bed-enlarged-on-grid-run]]

Time complexity O(n log C + log K) hai aur extra space O(n) hai.

Aam galti: `2A·k·k` ko 64 bits me guna karna. Search pehle bade k try karta hai aur value wrap ho jaati hai.

**Area aur border se bina ek bhi point dekhe andar ki ginti milti hai.**
