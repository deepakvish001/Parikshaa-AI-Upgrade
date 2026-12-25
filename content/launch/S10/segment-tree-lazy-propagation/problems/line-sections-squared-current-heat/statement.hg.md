Ek power line me `n` sections ek line me hain. Section `i` ka resistance `res[i]` hai aur usme current `cur[i]` behta hai. Wo `res[i] · cur[i]²` garmi barbaad karta hai. Negative current ulti taraf behta hai aur utni hi garmi barbaad karta hai.

Control room `q` messages bhejta hai:

- `1 l r x`: `l` se `r` tak har section ka current `x` se badalta hai (`x` negative bhi ho sakta hai).
- `2 l r`: batao ki sections `l` se `r` abhi kul kitni garmi barbaad kar rahe hain.

**Type 2 ke har message ka jawab do.**

Function `heatLoss(n, res, cur, ops)` likho (Python aur C me: `heat_loss`) jo jawab kram se lautaye.
