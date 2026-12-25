Ek pahadi observatory ke aas-paas warning lamps hain. Time poore seconds me `0` se gina jaata hai. Har lamp ka ek period `p` aur offset `r` hai, `0 ≤ r < p`: wo seconds `r`, `r + p`, `r + 2p` waghairah par flash karta hai. Tumhe `q` events kram se milte hain:

- `1 p r`: ek naya lamp on hota hai. Lamps ko on hone ke kram me numbers 1, 2, 3, … milte hain.
- `2 i 0`: lamp number `i` hamesha ke liye off hota hai. Is waqt wo on hai.
- `3 t 0`: sawaal: **abhi jo lamps on hain unme se kitne second `t` par flash karte hain?**

Sawaal ka second `t` events ke kram se juda nahi hai: sawaal kisi bhi second ke baare me ho sakta hai.

Function `countFlashes(events)` likho (Python aur C me: `count_flashes`) jo sawaalon ke jawab lautaye.
