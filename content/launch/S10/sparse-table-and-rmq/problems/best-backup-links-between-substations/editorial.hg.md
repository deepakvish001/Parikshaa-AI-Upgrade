## Samasya

**K alag links chuno, har ek zyada se zyada D km ka, jinka total sabse bada ho.**

```text
Input       Output
5 2 1 3     23
4 1 6 1 5
```

Teen sabse badi worth 9, 8 aur 6 hain, to total 23.

## Samasya samjho

- Worth `(a[i] + c×i) + (a[j] - c×j)` hai.
- `i` ke partners `i+1` se `i+D` tak ki positions hain.

> **Note:** Ek sub-station best links me kai baar aa sakta hai.

## Hal tak pahuncho

### Example 1: ek taakatwar station jiske do acche partners hain

Station 1 ke partners ke doosre hisse 3, 9, 5 lo. Pehle 9 lo. Phir range 3 wale left hisse aur 5 wale right hisse me bat jaati hai, to agla 5 hai.

**Kyun ye example?** Isse dikhta hai ki range ko phenkna nahi, todna hai.

### Brute force

Har link likh kar sort karo. n = 50000 aur bade D par ek billion se zyada links hain.

### Optimal

Fix `i` ke liye pehla hissa fix hai, to best partner uski range ka sabse bada `a[j] - c×j` hai. Positions rakhne wali sparse table use O(1) me deti hai. Max heap me har `i` ki ek entry daalo. Best entry pop karo, jodo, aur uski range `[lo, hi]` ko chuni hui `m` ke dono taraf `[lo, m-1]` aur `[m+1, hi]` se badlo. Har link theek ek entry me hai, to koi na khota hai na dobara aata hai. Ye `K` baar karo.

## Code likho

Input padho, `bestLinks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:best-backup-links-between-subs-run]]

Time complexity O((n + K) log n) hai aur extra space O(n log n) hai.

Aam galti: har sub-station ka sirf ek best partner rakhna.

**K best pairs ke liye heap me ranges rakho aur winner ke dono taraf todo.**
