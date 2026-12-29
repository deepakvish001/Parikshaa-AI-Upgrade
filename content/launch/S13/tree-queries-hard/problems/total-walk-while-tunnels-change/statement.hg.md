Har query cave `v` ke liye batao ki saare miners `v` tak pahunchne me kul kitne metre chalenge, jabki miners aur tunnel lengths badalte rehte hain.

- `n` caves hain. Cave `1` mine ke muh par hai, aur baaki har cave `i` kisi purani cave `p_i` se khodi gayi hai, to kinhi do caves ke beech theek ek raasta hai.
- `i` aur `p_i` ke beech ka tunnel shuru me `w_i` metre lamba hai. Shuru me mine khaali hai.

Phir `q` cheezein hoti hain:

- `1 v x`: `x` 0 se zyada ho to cave `v` me `x` aur miners aate hain. `x` 0 se kam ho to cave `v` ke `-x` miners ghar jaate hain. `v` me iske liye miners hamesha kaafi hote hain.
- `2 v y`: cave `v` aur `p_v` ke beech ka tunnel ab theek `y` metre lamba hai. `v` kabhi `1` nahi hota.
- `3 v`: har miner apni cave se `v` tak akele raaste se chalega, tunnels ki abhi ki length ke saath.

**Kind `3` ki har line ke liye saare miners ke metres ka sum lautao.** Ye sirf plan hai: koi nahi hilta.

`totalWalk(n, p, w, ops)` likho (Python aur C me: `total_walk`) jo answers order me lautaye.
