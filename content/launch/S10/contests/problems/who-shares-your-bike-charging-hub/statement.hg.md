Tree par hubs kholo-band karo aur gino ki kaun same hub share karta hai.

- `n` junctions junction `1` par rooted tree hain. Har doosre junction `i` ka parent `p_i` root ki taraf hai.
- `v` ka **zone** matlab `v` aur wo saare junctions jinka root ka raasta `v` se jaata hai.
- Bike **root ke raaste par pehle khule hub** par charge hoti hai, apna junction bhi gin kar. Raaste me koi khula na ho to uska koi hub nahi. Shuru me koi hub khula nahi.

`q` events kram me:

- `1 v`: `v` ka hub badalta hai: band ho to khulta hai, khula ho to band.
- `2 v`: **`v` ke zone ke wo junctions gino jinki bikes `v` wali bike ke hub par hi charge hoti hain.** Agar `v` wali bike ka koi hub nahi, to zone ke bina hub wale gino.

Function `sharedHub(n, parent, events)` likho (Python aur C me: `shared_hub`) jo type `2` events ke jawab kram me lautaye.
