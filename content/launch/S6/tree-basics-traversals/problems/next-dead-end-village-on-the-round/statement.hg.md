Gaon ke binary tree me har query `x` ke liye `x` ke baad aane wala pehla dead end (leaf) batao.

- Har gaon se zyada se zyada ek left aur ek right raasta aage jaata hai.
- Serve karne ka kram: har gaon ke liye pehle **uske left raaste ke saare gaon**, phir khud wo gaon, phir right raaste ke saare gaon.
- Har gaon ka apna alag number hai.
- Jis gaon se koi raasta aage nahi jaata wo **dead end** hai.

**Har query ke liye `x` ke baad aane wala pehla dead end batao.** Khud `x` nahi gina jaata, chahe wo dead end ho. Baad me koi dead end na ho to `-1`.

Function `nextDeadEnds(root, queries)` likho (Python aur C me: `next_dead_ends`) jo har query ka jawab usi kram me lautaye. `root` sabse upar wala node hai; input se tree pehle hi bana diya gaya hai.
