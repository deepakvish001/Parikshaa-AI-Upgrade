Subtree par hone wale har game ka winner batao.

- `n` camps tree banate hain. Camp `1` head office hai; har doosre camp `i` ka parent `p_i` uski taraf agla camp hai. Camp `i` me `a_i` chawal ke sacks hain.
- **Camp `v` par** game me sirf `v` aur uske peeche ke camps hain (jinka head office ka raasta `v` se jaata hai). `v` store hai.
- Asha aur Bhola baari baari chalte hain, Asha pehle. Ek move me `v` ke alawa koi camp `u` lo jisme kam se kam ek sack ho, uske **koi bhi positive number** sacks utha kar theek `k` camps `v` ki taraf le jao. Agar `v` `k` camps se paas hai, to sacks `v` par chhod do.
- `v` wale sacks phir kabhi nahi hilte. Jo chaal nahi chal sakta wo **haarta** hai.

`q` events hain:

- `1 u x`: camp `u` me ab `x` sacks hain.
- `2 v`: abhi ke sacks ke saath camp `v` par game. Sach me koi sack nahi hilta.

**Har game ke liye batao ki dono sabse achha khelein to kaun jeetta hai.**

Function `sackGame(n, parent, sacks, k, events)` likho (Python aur C me: `sack_game`) jo har game ke liye kram me Asha ka `A` ya Bhola ka `B` wali ek string lautaye.
