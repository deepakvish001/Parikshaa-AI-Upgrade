Floor `r` rows aur `c` columns ki tiles ka grid hai, aur tile `(i, j)` ki brightness `g[i][j]` hai. **Theek `k` mats bichhao aur sabse bada total score batao.** Agar floor par `k` mats nahi aa sakte, to jawab `-1` hai.

- Ek mat aisi do tiles dhakta hai jinki ek side saanjhi ho.
- Koi tile do mats ke neeche nahi ho sakti.
- Mat ka score uski do tiles ki brightness ka farq hai, `|a - b|`.

Function `bestMats(r, c, k, g)` likho (Python aur C me: `best_mats`) jo ye score lautaye.
