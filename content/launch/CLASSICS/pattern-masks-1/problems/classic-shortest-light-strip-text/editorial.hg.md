## Samasya

**Wo sabse chhoti letter strip banao jisme har stall ka naam dikhe, aur barabari ho to dictionary me pehli.**

```text
Input   Output
3       catea
cat
ate
tea
```

`cat` aur `ate` me `at` common hai, phir `tea` me `te`, to `catea` 5 letters me teeno naam rakhti hai.

## Samasya samjho

- Jo naam kisi doosre naam ke andar hai uske liye kuch nahi karna, pehle hi hata do.
- Sabse chhoti strip me naam ek ke baad ek sabse bade overlap ke saath aate hain.
- 12 naamon ke sirf 4096 sets bante hain.

> **Note:** Order tay ho gaya to strip bhi tay hai. Sawaal bas ye hai ki kaunsa order best hai.

## Hal tak pahuncho

### Example 1: teen naam jo chain banate hain

`ram`, `amu` aur `mux` lo. `ram` ke baad `amu` me `am` common hai, to `ramu`. Phir `mux` me `mu` common hai, to `ramux`. Baaki order zyada letters dohraate hain, to 5 letters best hai.

**Kyun ye example?** Yahan har jodi overlap karti hai, par ek hi disha kaam aati hai. Isse dikhta hai ki naamon ka order matter karta hai.

### Brute force

Naamon ka har order try karo aur jodo. Ye sahi hai, par 12 naam karib 479 million orders dete hain, bahut zyada.

### Optimal

`add[a][b]` nikaalo, yaani naam `a` ke baad naam `b` kitne letters jodta hai. `dp[mask][last]` rakho: `mask` ke naam use karne wali aur `last` par khatam hone wali best strip. Badhane ke liye koi bhi bacha naam jodo. Better strip matlab chhoti, ya barabar length me dictionary me pehle. Ye tulna sahi rehti hai kyunki dono strips ek hi naam par khatam hoti hain aur unme same naye letters judte hain.

## Code likho

Input padho, `shortestText` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-shortest-light-strip-t-run]]

Time complexity O(2^n · n^2 · L) hai aur extra space O(2^n · n · L) hai.

Aam galti: sabse bade overlap wali jodi pehle jodna. Ye greedy andaza hai aur fail hota hai.

**Jab items kam hon aur sirf set aur aakhri item matter kare, to mask ke saath aakhri item rakho.**
