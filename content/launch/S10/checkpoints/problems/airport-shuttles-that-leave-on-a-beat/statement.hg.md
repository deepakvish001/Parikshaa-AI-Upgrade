Shuttles se guest stop `n` par sabse pehle kis minute pahunch sakta hai, batao.

- `n` stops aur `r` one-way routes hain. Route `j` `k_j` stops ki list hai, visit ke kram me; stop dobara aa sakta hai.
- Route `j` ke shuttles pehle stop se minutes `0, p_j, 2p_j, 3p_j, ...` par hamesha nikalte hain. `i`-we stop se agle tak `t_i` minute. Shuttle rukta nahi.
- Guest minute `0` par stop `1` par hai. Apne stop par kisi bhi shuttle me chadh sakta hai, usi minute bhi, jitna chahe baithe, kahin bhi utre. Badalne me time nahi.

**Stop `n` par sabse pehla minute batao, ya namumkin ho to `-1`.**

Function `earliestArrival` likho (Python aur C me: `earliest_arrival`).
