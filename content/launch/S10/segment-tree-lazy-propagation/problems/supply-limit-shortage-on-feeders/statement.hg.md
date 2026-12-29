Supply limit ke range changes ke saath, feeders ki range ki total kami batao.

`n` feeders ek line me hain, feeder `i` ki fixed demand `demand[i]`. Limit `v` wale feeder me **kami** `demand[i] - v` hai agar demand `v` se zyada ho, warna `0`. Shuru me kisi feeder par limit nahi.

`q` operations hain, kram se:

- `1 l r v`: `l` se `r` ke har feeder par ab limit `v`. Wo purani ki jagah leti hai, aur badi ya chhoti ho sakti hai.
- `2 l r`: feeders `l` se `r` ki total kami batao.

**Type 2 ke har operation ka jawab do.** Demands kabhi nahi badalti.

Function `shortage(n, demand, ops)` likho jo jawab kram se lautaye. Har operation list `[type, l, r, v]` hai, type 2 ke liye `v = 0`.
