Corners ke wo pairs gino jinke beech seedha cut convex polygon ke dono hisse kaafi bade chhodta hai.

- Polygon ke corners `n` posts hain, **counter-clockwise** diye gaye, whole-number coordinates ke saath. Koi teen ek line par nahi.
- Ek post se doosre tak seedhi fence polygon ko do hisson me baant-ti hai.
- **Har hisse ka area kam se kam `K / 2`** hona chahiye, yaani area ka double kam se kam `K`.
- Side ke saath wali fence ek hisse ka area 0 chhodti hai, to wo kabhi allowed nahi.

**Wo post pairs gino jahan fence lag sakti hai.** `i` se `j` aur `j` se `i` ek hi fence hai.

Function `countFences(n, k, x, y)` likho (Python aur C me: `count_fences`) jo ye ginti lautaye.
