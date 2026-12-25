## Samasya

**Tunnels ki wo runs `l..r` gino jinhe band karne par zyada se zyada `k` groups bachte hain.**

```text
Input   Output
5 6 2   14
1 2
2 3
3 1
3 4
4 5
5 2
```

Tunnel 1 se shuru hone wali runs tunnel 3 tak ja sakti hain. Tab cave 1 akela hai aur baaki chaar caves tunnels 4, 5 aur 6 se jude hain.

## Samasya samjho

- Tunnels `1..l-1` aur `r+1..m` khuli hain: ek prefix aur ek suffix.
- Safe run ka hissa bhi safe hai, kyunki tab aur tunnels khuli hoti hain.
- Jawab 2^31 se bada ho sakta hai, isliye 64-bit number lo.

> **Note:** Har `l` ke liye sirf sabse bada safe `r` matter karta hai. Usse `r - l + 1` runs milti hain.

## Hal tak pahuncho

### Example 1: teen caves ka ring

Tunnels 1-2, 2-3, 3-1 aur `k = 1` lo. Koi bhi ek tunnel band ho sakti hai, par do nahi. `l = 1, 2, 3` ke liye sabse bada safe `r` 1, 2, 3 hai, to jawab 3 hai.

**Kyun ye example?** `l` badhne par border `r` sirf right me jaata hai. Aage sab kuch isi par tika hai.

### Brute force

Har `l` ke liye groups phir se banao. Ye karib `m^2`, yaani 5 · 10^9 steps hai.

### Optimal

Border ko `best(l)` kaho. Beech wala `l` lo, `l - 1` tak ki prefix tunnels jodo, aur phir right se tunnels jodo jab tak zyada se zyada `k` groups na bachein. Isse `best(l)` milta hai. Chhote `l` ka border zyada se zyada itna hai, bade `l` ka kam se kam itna. Ek half solve karne se pehle wo saari tunnels kholo jo uske har `l` ke liye khuli hain; baad me unhe undo karo. Tab recursion ka har level har tunnel ko kuch hi baar jodta hai. DSU me union by size hai, path compression nahi, isliye aakhri joins undo ho sakte hain.

## Code likho

Input padho, `countRuns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:night-closure-tunnel-runs-run]]

Time complexity O(m log m log n) hai aur extra space O(n + m) hai.

Aam galti: tunnels ko ek ek karke check karna. Do tunnels akele me harmless ho sakti hain aur saath me mine ko kaat sakti hain.

**Border jo sirf right me jaata hai, aur structure jo sirf aakhri step undo kar sakta hai: border par divide and conquer.**
