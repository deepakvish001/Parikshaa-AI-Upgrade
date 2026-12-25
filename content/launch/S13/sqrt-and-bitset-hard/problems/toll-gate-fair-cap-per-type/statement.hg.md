Ring road ke camera ne `n` vehicles usi kram me likhe jisme wo aaye. Vehicle `i` ka type `t_i` hai.

Office is list ke saath "agar aisa ho to" khelta hai. `q` plans me se har ek me sirf vehicles `l, l+1, ..., r` toll gate par aate hain, aur gate zyada se zyada `k` vehicles ko nikaal sakta hai. Sabke saath barabari ho, isliye office ek **cap** `c` chunta hai: har type ke zyada se zyada `c` vehicles nikalte hain. Yaani plan me jis type ke `f` vehicles hain, uske `min(f, c)` nikalte hain.

Cap ek poora number hona chahiye, `0` ya zyada, aur saare types ka jod `k` se zyada nahi hona chahiye. Office ko aisa sabse bada cap chahiye. Par sabse common type ki ginti se upar cap badhane se kuch nahi badalta, isliye **cap plan ke sabse common type ki ginti se bada kabhi nahi hota**.

**Har plan ke liye sabse bada allowed cap batao, aur us cap par kitne vehicles nikalte hain.**

Function `fairCaps(n, types, plans)` likho (Python aur C me: `fair_caps`) jo har plan ke dono numbers kram se lautaye.
