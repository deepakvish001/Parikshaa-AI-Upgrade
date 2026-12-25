Ek university library ki course shelf par `n` kitabein ek line me rakhi hain, positions `1` se `n` par. Position `i` wali kitab me `pages[i]` pages hain.

Ek student position `l` par khada hai aur right ki taraf chalta hai. Wo sirf un kitabon ko dekhta hai jinme kam se kam `x` aur zyada se zyada `y` pages hain. **Har student ke liye batao ki position `l` ya uske baad aisi `k`-vi kitab kis position par hai, ya `-1` agar `k` se kam hain.**

Students ek ke baad ek aate hain, aur har sawaal pichhle jawab se **lock** hai. Tumhe `l` ki jagah ek number `e` milta hai, aur asli start `l = e XOR last` hai. `last` pichhle student ke liye print kiya gaya jawab hai. Pehle student ke liye, aur `-1` jawab ke baad, `last` `0` hota hai.

Function `kthBooks(pages, asks)` likho (Python aur C me: `kth_books`), jahan har sawaal `(e, k, x, y)` hai. Ye jawab order me lautata hai.
