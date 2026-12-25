School me `n` rooms aur ek **door register** hai: `n` characters ki `n` lines. Line `i` ka character `j`, `1` hai agar register kehta hai "room `i` se room `j` ja sakte ho", warna `0`. Room ki apne aap wali entry hamesha `0` hoti hai.

Har darwaza dono taraf chalta hai, to register ko bhi dono taraf milna chahiye. Do rooms ki jodi **doubtful** hai agar wo ek direction me likhi hai par doosri me nahi. Dono direction me likhi ho, ya kisi me nahi, to theek hai.

**Doubtful jodiyon ki ginti batao, aur wo room jo sabse zyada doubtful jodiyon me hai.** Kai rooms barabar hon to sabse chhota number lo. Koi doubtful jodi na ho to room `0` hai.

Function `registerCheck(n, rows)` likho (Python aur C me: `register_check`) jo dono numbers lautaye.
