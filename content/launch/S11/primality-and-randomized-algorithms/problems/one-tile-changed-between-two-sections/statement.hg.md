Ek tile layer ke paas `n` tiles ki ek lambi patti hai. Tile `i` ka colour code `colour[i]` hai. Wo `q` sawaal poochta hai. Har sawaal me same length ke do sections hote hain: section A tile `a` se shuru hota hai, section B tile `b` se, aur dono me `len` tiles hain. Sections overlap kar sakte hain.

Sirf **har colour ki tiles ki ginti** matter karti hai, unka order nahi. Use jaanna hai ki section A ka collection, **zyada se zyada ek tile ka colour** badal kar, section B ka collection ban sakta hai ya nahi.

**Har sawaal ka jawab do:**

- `0 0` agar dono sections me har colour ki tiles pehle se barabar hain.
- `x y` agar A ki theek ek tile ko colour `x` se alag colour `y` me badalne par collections barabar ho jaate hain.
- warna `-1 -1`.

Function `changedTiles(colour, queries)` likho (Python aur C me: `changed_tiles`).
