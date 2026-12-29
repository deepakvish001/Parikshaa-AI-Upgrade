Current ke range changes ke saath, sections ki range ki total barbaad garmi batao.

Line me `n` sections hain. Section `i` ka resistance `res[i]` aur current `cur[i]` hai, aur wo `res[i] · cur[i]²` garmi barbaad karta hai. Negative current ulti taraf behta hai aur utni hi garmi karta hai.

`q` messages hain:

- `1 l r x`: `l` se `r` ke har section ka current `x` se badalta hai (`x` negative ho sakta hai).
- `2 l r`: sections `l` se `r` ki abhi ki total garmi batao.

**Type 2 ke har message ka jawab do.**

Function `heatLoss(n, res, cur, ops)` likho (Python aur C me: `heat_loss`) jo jawab kram se lautaye.
