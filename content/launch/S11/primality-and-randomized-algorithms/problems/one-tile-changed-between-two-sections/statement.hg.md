Patti me `n` tiles hain, aur tile `i` ka colour code `colour[i]` hai. `q` sawaalon me se har ek section A (tile `a` se shuru) aur section B (tile `b` se shuru) batata hai, dono me `len` tiles. Sirf **har colour ki tiles ki ginti** matter karti hai, unka order nahi. Sections overlap kar sakte hain.

**Har sawaal ka jawab do:**

- `0 0` agar dono sections me har colour ki tiles pehle se barabar hain.
- `x y` agar A ki theek ek tile ko colour `x` se alag colour `y` me badalne par collections barabar ho jaate hain.
- warna `-1 -1`.

Function `changedTiles(colour, queries)` likho (Python aur C me: `changed_tiles`).
