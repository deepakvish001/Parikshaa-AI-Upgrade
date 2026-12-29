Har job ke liye nikaalo ki lines `l` se `r` ek hi baar me bina galti type karne me expected kitne second lagte hain.

Letter me `n` lines hain. Line `i` me `t_i` second lagte hain, aur wo `a_i / 100` probability se bina galti type hoti hai. Har line ki har koshish independent hai.

Job `l r` me lines `l, l+1, ..., r` kram se type karni hain, **saari ek run me bina galti**. Galti line ke ant me hi pata chalti hai, to `t_i` second kharch ho jaate hain. Phir line `l` se dobara shuru.

**`q` jobs me se har ek ke expected second lautao,** modulo `998244353`. Har job naye sire se. Jawab fraction `P/Q` hai; `P · Q^(-1) mod 998244353` print karo.

Function `typingTimes(t, a, jobs)` likho (Python aur C me: `typing_times`) jo har job ki ek value lautaye.
