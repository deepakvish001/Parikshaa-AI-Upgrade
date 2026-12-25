Ek architect ke workers ne `n` numbered tiles ek row me laga di hain, par pattern badalna hai. Jo tile abhi jagah `i` par hai, use nayi jagah `p_i` par le jana hai. Har jagah par theek ek tile aati hai, yani `p`, `1..n` ka permutation hai.

Plan length `n` ki string `s` hai:

- agar `s_i` `+` hai, to jagah `i` wali tile ko **daayin** taraf jana hai (`p_i > i`);
- agar `s_i` `-` hai, to **baayin** taraf (`p_i < i`).

Koi tile apni jagah par nahi rehti. Tile ko `i` se `p_i` le jana `|p_i − i|` steps ki walk hai. Workers ko kul **theek `S`** steps ke paise milte hain.

**Nayi jagahein `p_1, ..., p_n` batao jo plan maanein aur theek `S` steps lein, ya batao ki aisi koi nahi hain.** Koi bhi sahi jawab chalega.

Function `carryTiles(s, S)` likho (Python aur C me: `carry_tiles`) jo `p` lautaye, ya koi sahi `p` na ho to empty list (C me: `NULL`).
