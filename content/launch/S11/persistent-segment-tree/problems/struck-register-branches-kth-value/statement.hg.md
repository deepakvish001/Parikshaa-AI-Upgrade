Register numbers ki list hai, har line me ek. Edition `0` khaali hai. Editions kabhi badle nahi jaate; `q` orders purane editions se naye banate hain ya unke baare me poochhte hain:

- `1 v x`: edition `v` ki copy banao aur number `x` ko nayi aakhri line par likho. Naye edition ke roop me save karo.
- `2 v s`: edition `v` ki copy banao aur uski aakhri `s` lines kaat do. Naye edition ke roop me save karo. `s` zyada se zyada `v` ki lines ki ginti hai.
- `3 v i j k`: edition `v` ki lines `i` se `j` dekho aur unme **k-th sabse chhota** number batao. Koi edition nahi banta.

Naye editions ko banne ke kram me number `1, 2, 3, ...` milte hain. Barabar numbers utni baar gine jaate hain jitni baar wo aate hain. **Har kind 3 order ka jawab do.**

Function `registerKth(q, t, v, x, y, z)` likho (Python aur C me: `register_kth`) jo jawab kram se lautaye. Order number `o` ka kind `t[o]`, edition `v[o]`, aur phir line jaise `x[o]`, `y[o]`, `z[o]` hain. Jo number nahi hain wo `0` hain.
