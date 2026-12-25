Electricity board ka control room ek line me lage `n` feeders sambhalta hai. Feeder `i` ki demand fixed hai: `demand[i]` units. Control room feeders par **supply limit** laga sakta hai. Limit `v` wale feeder me `demand[i] - v` units ki **kami** hoti hai agar uski demand `v` se zyada hai, warna `0` units ki.

Shuru me kisi feeder par limit nahi hai, to kahin koi kami nahi. Phir `q` operations isi kram me hote hain:

- `1 l r v`: `l` se `r` tak har feeder par ab limit `v` hai. Nayi limit purani ki jagah leti hai. Wo zyada bhi ho sakti hai aur kam bhi.
- `2 l r`: `l` se `r` tak ke feeders ki total kami batao.

**Type 2 ke har operation ka jawab do.** Demand kabhi nahi badalti.

Function `shortage(n, demand, ops)` likho jo jawab kram se lautaye. Har operation ek list `[type, l, r, v]` hai, type 2 me `v = 0` hota hai.
