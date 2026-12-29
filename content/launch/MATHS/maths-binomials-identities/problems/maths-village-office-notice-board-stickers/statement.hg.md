**`n × n` board par theek `m` laal stickers (ek cell me zyada se zyada ek) chipkane ke alag tareeke gino**, modulo `1000000007`.

Board ki koi upar wali side nahi hai.

- **Lakdi** ka board (`g = 0`) 90, 180 ya 270 degree ghumaya ja sakta hai, par palta nahi ja sakta.
- **Sheeshe** ka board (`g = 1`) ghumaya bhi ja sakta hai aur palta bhi ja sakta hai, to mirror images bhi ginte hain.

Do sticker patterns **ek hi** hain agar inme se koi move ek ko doosre par le jaye. `t` sawaal hain.

Function `boardPatterns(queries)` likho (Python aur C me: `board_patterns`) jo har sawaal `(n, m, g)` ka jawab lautaye.
