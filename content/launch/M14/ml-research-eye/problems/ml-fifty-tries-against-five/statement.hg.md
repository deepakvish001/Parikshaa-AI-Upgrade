Ek lab kehti hai ki uska naya crop model purane se behtar hai. Par naye model ko 50 random trials se tune kiya gaya aur purane ko 5 se, aur dono taraf sirf apna best trial dikhaya gaya. Zyada koshish se best behtar aata hai, kharab model ka bhi.

Saare trials ke scores rakhe hue hain: `ours` aur `base` (zyada matlab behtar). Barabari ke liye dono ko `b` trials ka **same budget** do. Socho ki ek taraf apne likhe hue trials mein se `b` random uthati hai aur unka best batati hai. $E(b)$ saare possible draws par us best ka exact average hai. Uthane ke do tareeke hain:

- `again = 0`: `b` **alag alag** likhe hue trials, `b` trials ka har set barabar chance wala;
- `again = 1`: ek ke baad ek `b` draws, har baar koi bhi likha hua trial barabar chance se, isliye trial **dobara** aa sakta hai.

Do trials ka score barabar ho tab bhi wo do trials hain.

1 se `top` tak ke budgets par gap $E_{ours}(b) - E_{base}(b)$ dekho. Gap `0.000001` se zyada ho to ours **aage** hai, `-0.000001` se kam ho to **peeche**, warna barabar. Order ek se zyada baar badal sakta hai.

**`fair_tuning(ours, base, again, top, b)` likho.** `ours` aur `base` kisi bhi do lengths ke 1-D float arrays hain. Chaar values return karo: $E_{ours}(b)$, $E_{base}(b)$, 1 se `top` tak ka sabse chhota budget jis par ours aage hai, aur sabse chhota jis par wo peeche hai; jahan aisa koi nahi, wahan `0`. Inputs ko mat badalna.
