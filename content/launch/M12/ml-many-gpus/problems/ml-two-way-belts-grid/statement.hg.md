Machines (**sheds**) ki grid par load ko do all-reduce routes me aise baanto ki sabse jaldi khatam ho.

Sheds `a` rows aur `b` columns ki grid me hain. Row belts row ke `b` sheds ko jodti hain, column belts column ke `a` sheds ko; dono ek saath chal sakti hain. Har shed ke paas `V` crates (ek gradient) hain, aur ant me har shed ke paas sabke loads ka sum hona chahiye.

`z` crates wale `p` sheds ka group do kaam karta hai; uski belts second me `v` crates dhoti hain aur har move shuru karne me `h` seconds; crate jodne me `add` seconds.

- **Join**: `z / p` crates ke `p − 1` moves, aur aane wala har crate judta hai. Har shed ke paas `z / p` jude crates. Time: $(p-1)\left(h + \frac{z}{p}\left(\frac{1}{v} + \text{add}\right)\right)$.
- **Hand out**: wapsi, `z / p` ke `p − 1` moves bina jode. Time: $(p-1)\left(h + \frac{z}{p} \cdot \frac{1}{v}\right)$.

Do routes hain, har ek teen phases ka:

| phase | route R (rows first) | route C (columns first) |
|---|---|---|
| 1 | join in every row | join in every column |
| 2 | join, then hand out, in every column, with `1/b` of the crates | join, then hand out, in every row, with `1/a` of the crates |
| 3 | hand out in every row | hand out in every column |

Crates ka hissa `x` route R se aur `1 − x` route C se ek saath jaata hai. Phase tabhi shuru jab **dono** routes pichhla khatam kar lein, to wo slower jitna lamba hai. Phases 1 aur 3 me `z` us route ka poora hissa hai. Bina crates wala route (R ke liye `x = 0`, C ke liye `x = 1`) koi time nahi leta, starts bhi nahi.

**`split_the_load(a, b, sizes, row_speed, col_speed, row_start, col_start, add)` likho.** `sizes` loads `V` ka 1-D float array; speeds `v` aur starts `h` do tarah ki belts ke. Har load ke liye 0 se 1 tak ka wo hissa `x` jiska teeno phases ka total time sabse kam, aur wo time return karo. Kai hisse barabar tez hon ($10^9$ me ek hisse se kam farak wale times barabar) to **sabse chhota** `x`. Inputs ko mat badalna.
