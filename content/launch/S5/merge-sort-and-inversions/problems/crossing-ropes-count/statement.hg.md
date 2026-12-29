`n` rassiyan left poles `1..n` ko right poles `1..n` se jodti hain: rassi `i` left pole `i` se right pole `p[i]` tak jaati hai, aur `p`, `1..n` ka permutation hai. Rassiyan `i < j` theek tab **cross** karti hain jab `p[i] > p[j]`, yaani cross hone wale pairs `p` ke **inversions** hain.

Phir `q` orders aate hain, "**rassi `x` aur `y` ke right sire swap karo**": rassi `x` pole `p[y]` par aur rassi `y` `p[x]` par. Swap bane rehte hain. `x`, `y` ke barabar (kuch nahi badalta) ya `y` se bada ho sakta hai.

**Kisi order se pehle, aur phir har order ke baad, cross hone wale pairs ki ginti print karo.**

Teen functions likho:

- `sortCount(a, lo, hi)` (Python me `sort_count(a, tmp, lo, hi)`, C me `sort_count`): `a[lo..hi]` ko merge sort karo aur uske inversions lautaao;
- `countCrossings(p)` (Python aur C me: `count_crossings`): pehli ginti, `p` ki copy par `sortCount` se;
- `swapDelta(p, x, y)` (Python aur C me: `swap_delta`): rassi `x` aur `y` ke sire swap hone par ginti kitni badalti hai, sab dobara gine **bina**. Sirf pair `(x, y)` aur `x` aur `y` ke beech ki rassiyan badal sakti hain, isliye ek order `O(|x − y|)` ka hai.

Ginti `4999950000` tak ja sakti hai, jo `2147483647` se zyada hai: 64-bit numbers use karo (C++ aur C me `long long`, Java me `long`).
