Ek chhote island ki jetty par **har raat ek boat** ruk sakti hai, raat `1, 2, 3, ...`. Boat `i` raat `d[i]` tak ki kisi ek raat ruk sakti hai, aur uske liye `v[i]` rupaye deti hai. Jetty ka keeper raatein is tarah baantta hai ki **total paisa sabse zyada** ho. Kisi boat ko koi raat na mile, ye bhi ho sakta hai.

Ab sirf ek boat `i` ki boli badlo, kisi bhi amount `y ≥ 0` par. Ek seema `c[i]` hoti hai: agar `y > c[i]` ho, to har best plan me boat `i` ko raat milti hai; agar `y < c[i]` ho, to kisi bhi best plan me nahi milti.

**Har boat ki seema `c[i]` batao.** Agar har `y > 0` par boat `i` ko har best plan me raat milti hai, to seema `0` hai. Baaki boats ki boli wahi rehti hai.

Function `lowestBids(n, d, v)` likho (Python aur C me: `lowest_bids`) jo `n` seemayein lautaye.
