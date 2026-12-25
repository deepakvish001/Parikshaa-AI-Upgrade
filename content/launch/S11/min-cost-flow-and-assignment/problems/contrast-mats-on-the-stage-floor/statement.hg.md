Stage floor `r` rows aur `c` columns ki tiles ka ek grid hai. Tile `(i, j)` ki brightness `g[i][j]` hai.

Stage crew ko **theek `k`** mats bichhane hain. Ek mat aisi do tiles dhakta hai jinki ek side saanjhi ho. Koi tile do mats ke neeche nahi ho sakti.

Lighting designer ko contrast pasand hai: mat ka score uski do tiles ki brightness ka farq hai, `|a - b|`.

**In `k` mats ka sabse bada total score batao.** Agar floor par `k` mats nahi aa sakte, to jawab `-1` hai.

Function `bestMats(r, c, k, g)` likho (Python aur C me: `best_mats`) jo ye score lautaye.
