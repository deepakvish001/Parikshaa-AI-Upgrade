`n` kitabein ek line me positions `1` se `n` par hain, aur position `i` wali kitab me `pages[i]` pages hain. Har sawaal ke liye **position `l` ya uske baad aisi `k`-vi kitab ki position batao jisme kam se kam `x` aur zyada se zyada `y` pages hon, ya `-1` agar `k` se kam hain.**

Sawaal pichhle jawab se **lock** hain:

- Tumhe `l` ki jagah ek number `e` milta hai, aur asli start `l = e XOR last` hai.
- `last` pichhle sawaal ka jawab hai. Pehle sawaal ke liye, aur `-1` jawab ke baad, `last` `0` hota hai.

Function `kthBooks(pages, asks)` likho (Python aur C me: `kth_books`), jahan har sawaal `(e, k, x, y)` hai. Ye jawab order me lautata hai.
