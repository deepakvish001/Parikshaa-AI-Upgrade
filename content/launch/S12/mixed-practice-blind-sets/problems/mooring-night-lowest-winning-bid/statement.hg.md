**Har boat `i` ki seema `c[i]` batao.**

- Jetty par **har raat ek boat** ruk sakti hai, raat `1, 2, 3, ...`.
- Boat `i` raat `d[i]` tak ki kisi ek raat ruk sakti hai, aur uske liye `v[i]` rupaye deti hai.
- Raatein is tarah banti hain ki **total paisa sabse zyada** ho. Kisi boat ko koi raat na mile, ye bhi ho sakta hai.
- Sirf ek boat `i` ki boli badlo, kisi amount `y ≥ 0` par. Seema `c[i]` aisi hai ki: `y > c[i]` ho to har best plan me boat `i` ko raat milti hai; `y < c[i]` ho to kisi bhi best plan me nahi milti.
- Agar har `y > 0` par boat `i` ko har best plan me raat milti hai, to seema `0` hai. Baaki boats ki boli wahi rehti hai.

Function `lowestBids(n, d, v)` likho (Python aur C me: `lowest_bids`) jo `n` seemayein lautaye.
