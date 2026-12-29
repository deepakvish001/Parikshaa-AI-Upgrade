Do circuits par range add, swap aur copy ke saath, range ke sabse bade loads batao.

Line me `n` spans hain, har ek me circuits `1` aur `2`. Shuru me span `i` ke circuit `1` par `a[i]` kW aur circuit `2` par `b[i]` kW. Load negative ho sakta hai.

`q` actions hain:

- `1 c l r x`: `l` se `r` ke har span par circuit `c` ka load `x` se badalta hai.
- `2 l r`: `l` se `r` ke har span par dono circuits apne load badal lete hain.
- `3 c l r`: `l` se `r` ke har span par circuit `c` doosre ko **mirror** karta hai: ab uska load doosre wala hai. Doosra nahi badalta.
- `4 l r`: spans `l` se `r` ke teen numbers batao: circuit `1` ka sabse bada load, circuit `2` ka sabse bada load, aur kisi ek span par dono ka sabse bada **total**.

**Type 4 ke har action ka jawab do.**

Function `worstLoading(n, a, b, ops)` likho (Python aur C me: `worst_loading`) jo har report ka ek triple lautaye.
