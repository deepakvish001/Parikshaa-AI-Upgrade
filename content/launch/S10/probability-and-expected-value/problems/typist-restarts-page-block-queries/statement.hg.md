District court ke ek typist ke paas `n` lines ka letter hai. Line `i` type karne me `t_i` seconds lagte hain, aur wo use bina galti ke `a_i / 100` probability se type karti hai. Har line ki har koshish independent hai.

Clerk use `q` kaam deta hai. Kaam `l r` me use lines `l, l+1, ..., r` kram se type karni hain, **ek hi run me sab bina galti ke**. Galti line khatam hone par hi pakdi jaati hai, isliye `t_i` seconds kharch ho chuke hote hain. Phir wo panna phenk kar line `l` se dobara shuru karti hai.

**Har kaam ke liye batao ki use poora hone me expected kitne seconds lagte hain**, modulo `998244353`. Har kaam naye sire se shuru hota hai. Jawab ek fraction `P/Q` hai; `P · Q^(-1) mod 998244353` print karo.

Function `typingTimes(t, a, jobs)` likho (Python aur C me: `typing_times`) jo har kaam ki ek value lautaye.
