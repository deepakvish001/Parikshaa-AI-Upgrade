**Har type `3` step ke liye batao ki part `l` se `r` tak driver ko kitne boards dikhte hain.** Road me `n` parts, part `i` ki speed limit `s_i`.

`g` parts ke `k` sections, to `n = k · g`; shuru me ek section ki limit har jagah same, aur list bahar ka code banata hai.

Ek board part `l` ki shuruaat me, phir sirf wahan jahan limit pichhle part se alag ho. `60 60 80 60` ke liye 3 boards.

`q` steps:

- `1 l r x`: `l` se `r` me `x` se upar har limit `x` ho jaati hai.
- `2 l r v`: `l` se `r` ki har limit `v` badhti hai.
- `3 l r`: sawaal, abhi ki limits ke saath.

`speedBoards(n, limit, steps)` likho (Python aur C me: `speed_boards`) jo jawab kram se lautaye.
