Ek cycle factory har wheel rim par ek design print karti hai. Design `L` letters ka ek circle hai, jo string `ring` me diya hai (ek mark se clockwise padha hua). Paint shop ke paas `n` decal strips hain. Strip `i` par word `strips[i]` likha hai.

Worker strip `i` leta hai, phir ek **alag** strip `j`, `j` ko `i` ke theek baad chipkata hai, aur jude hue piece ko rim par ghumata hai. Pair `(i, j)` **chalta hai** agar dono strips circle ko bina gap aur overlap ke poora dhak lein, aur wheel ko sahi ghumane par wo `ring` jaisa padha jaye. Yaani `strips[i] + strips[j]` `ring` ka ek cyclic shift ho. Strips ko ulta ya peeche se nahi padha jata.

**Aise ordered pairs `(i, j)` gino jahan `i ≠ j` ho aur pair chalta ho.** Same word wali do strips bhi alag strips hain. Wheel ke kai turns match karein tab bhi pair ek hi baar gina jata hai.

Function `countPairs(ring, strips)` likho (Python me: `count_pairs`).
