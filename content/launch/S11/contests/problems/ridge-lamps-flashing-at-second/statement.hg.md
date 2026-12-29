Time poore seconds me `0` se gina jaata hai. Har lamp ka period `p` aur offset `r` hai, `0 ≤ r < p`: wo seconds `r`, `r + p`, `r + 2p` waghairah par flash karta hai. `q` events kram se aate hain:

- `1 p r`: ek naya lamp on hota hai. Lamps ko on hone ke kram me numbers 1, 2, 3, … milte hain.
- `2 i 0`: lamp `i` hamesha ke liye off hota hai. Is waqt wo on hai.
- `3 t 0`: **abhi jo lamps on hain unme se kitne second `t` par flash karte hain?**

Second `t` ka events ke kram se koi nata nahi: sawaal kisi bhi second ke baare me ho sakta hai.

Function `countFlashes(events)` likho (Python aur C me: `count_flashes`) jo sawaalon ke jawab lautaye.
