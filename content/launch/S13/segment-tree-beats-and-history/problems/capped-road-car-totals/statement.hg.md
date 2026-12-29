**Har type `3` event ke liye stretches `l` se `r` par minute `0` se `t` tak guzri gaadiyon ka sum batao.** Road me `n` stretches hain. Shuru me stretch `i` se har minute `f_i` gaadiyan guzarti hain; ye uska **flow** hai.

Road me `g` stretches ki `k` localities hain, to `n = k · g`. Shuru me ek locality ke saare stretches ka flow same; poori list bahar ka code banata hai.

`q` events hain, minute kabhi ghatta nahi:

- `1 t l r x`: **cap**: `l` se `r` me `x` se upar har flow `x` ho jaata hai.
- `2 t l r v`: `l` se `r` ka har flow `v` badhta hai, purane cap se upar bhi ja sakta hai.
- `3 t l r`: sawaal.

Badlav minute `t` se lagu hota hai. `d` minute tak flow `f` se theek `f · d` gaadiyan.

`carTotals(n, flow, events)` likho (Python aur C me: `car_totals`) jo jawab kram se lautaye.
