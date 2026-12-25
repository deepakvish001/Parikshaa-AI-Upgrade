Idukki ki pahaadiyon me lambi seedhiyon par ilaichi ugti hai. Zameen `n` rows aur sirf `m` columns ki ek strip hai. Har cell **free** (`.`) hai ya **chattaan** (`#`).

Chattaanein dohrati hain. `p` rows ka ek pattern diya hai, aur zameen yahi pattern baar baar hai: zameen ki row `i` (`0` se) pattern ki row `i mod p` jaisi dikhti hai. Zameen me theek `n` rows hain, isliye pattern ki aakhri copy beech me kat sakti hai.

Ek trader ek **plot** kiraye par lena chahta hai: ek ya zyada free cells ka set jo connected ho. Connected matlab plot ke kisi bhi cell se kisi bhi doosre tak plot ke un cells se ja sakte ho jinki side common hai. Plot ka shape kuch bhi ho sakta hai. Wo zameen par kahin bhi ho sakta hai, aur pehli ya aakhri row ko chhoona zaroori nahi.

**Alag alag plots gino, modulo `10^9 + 7`.** Do plots alag hain jab koi cell ek me hai aur doosre me nahi.

Function `plotCount(n, m, p, pattern)` likho (Python aur C me: `plot_count`) jo ye ginti lautaye.
