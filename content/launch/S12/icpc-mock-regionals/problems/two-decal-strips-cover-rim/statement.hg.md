**Aise ordered pairs `(i, j)` gino jahan `i ≠ j` ho aur `strips[i] + strips[j]` `ring` ka ek cyclic shift ho.**

- `ring` `L` letters ka ek circle hai, ek mark se clockwise padha hua.
- `n` strips hain. Strip `i` par word `strips[i]` likha hai.
- Strip `j` ko strip `i` ke theek baad chipka kar jude hue piece ko rim par ghumate hain. Pair **chalta hai** agar dono circle ko bina gap aur overlap ke poora dhak lein, aur wheel ko sahi ghumane par wo `ring` jaisa padha jaye.
- Strips ko ulta ya peeche se nahi padha jata.
- Same word wali do strips bhi alag strips hain.
- Wheel ke kai turns match karein tab bhi pair ek hi baar gina jata hai.

Function `countPairs(ring, strips)` likho (Python me: `count_pairs`).
