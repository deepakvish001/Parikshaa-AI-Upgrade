Ek delivery company ki roads `n` junctions ka tree banati hain, jiski root depot yaani junction `1` hai. Baaki har junction `i` ka ek parent `p_i` hai, depot ki taraf agla junction. Junction `v` ka **zone** hai `v` aur wo saare junctions jinka depot tak raasta `v` se guzarta hai.

Kisi junction par charging hub khula ho sakta hai. Bike **depot ki taraf raaste ke pehle khule hub** par charge hoti hai, apna junction bhi gina jaata hai. Poore raaste par koi khula hub na ho to bike ka koi hub nahi. Shuru me koi hub khula nahi hai.

`q` events kram se handle karo:

- `1 v`: junction `v` ka hub badalta hai. Band hub khul jaata hai, aur khula hub band ho jaata hai.
- `2 v`: **`v` ke zone ke un junctions ko gino jinki bikes usi hub par charge hoti hain jahan `v` wali bike hoti hai.** Agar `v` wali bike ka koi hub nahi, to `v` ke zone ke un junctions ko gino jinka koi hub nahi.

Function `sharedHub(n, parent, events)` likho (Python aur C me: `shared_hub`) jo type `2` events ke jawab kram se lautaye.
