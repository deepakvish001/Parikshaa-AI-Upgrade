Aisi nayi jagahein `p_1, ..., p_n` batao jo directions ka plan maanein aur theek `S` steps lein, ya batao ki koi nahi hain.

- `n` numbered tiles row me hain. Jagah `i` wali tile nayi jagah `p_i` par jaati hai, aur `p`, `1..n` ka permutation hai.
- Plan length `n` ki string `s` hai: `s_i` `+` ho to tile **daayin** taraf (`p_i > i`); `-` ho to **baayin** (`p_i < i`).
- Yaani koi tile apni jagah par nahi rehti.
- `i` se `p_i` le jaane me `|p_i − i|` steps lagte hain, aur total **theek `S`** hona chahiye.

Koi bhi sahi jawab chalega.

Function `carryTiles(s, S)` likho (Python aur C me: `carry_tiles`). **`p` return karo, ya koi sahi `p` na ho to empty list (C me: `NULL`).**
