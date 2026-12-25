Ek feeder `n` poles ka tree hai. Pole `1` transformer hai. Baaki har pole `i` apne parent pole `p_i < i` se `s_i` strength wali line se juda hai. Pole `i` se `h_i` ghar jude hain.

`w` force wala storm har us line ko tod deta hai jiska `s_i < w` ho.

Ek lineman pole `v` par portable generator lekar khada hai aur use chalu karta hai. Current sirf **neeche** ki taraf, pole se uske children tak, un lines se jaata hai jo nahi tooti.

**Har sawaal `v, w` ke liye gino kitne gharon ko bijli milti hai: pole `v` ke aur uske neeche ke har us pole ke jo abhi bhi `v` se juda hai.**

Har sawaal ek alag storm hai. Function `poweredHouses(parent, strength, houses, vs, ws)` likho (Python aur C me: `powered_houses`) jo har sawaal ki ek ginti lautaye.
