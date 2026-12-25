Goldsmith school me apprentices ek bahut lambi chain par practice karte hain jisme `n` links hain. Shuru me place `p` wale link par number `p` likha hai, `1` se `n` tak har `p` ke liye. Number apne link par hi rehta hai.

Master ek ke baad ek `q` orders deta hai:

- `1 l r`: places `l..r` wala hissa lo aur palat do, taaki uska aakhri link pehle aa jaye.
- `2 l r k`: places `l..r` wala hissa nikaalo, gap band karo, aur hisse ko wapas (bina palte) aise lagao ki uska pehla link ab place `k` par ho.
- `3 p`: place `p` wale link ka number batao.
- `4 x`: number `x` wale link ka place batao.

**Type `3` aur `4` ke har order ka jawab do.**

Function `chainAnswers(n, orders)` likho (Python aur C me: `chain_answers`) jo jawab isi order me lautaye.
