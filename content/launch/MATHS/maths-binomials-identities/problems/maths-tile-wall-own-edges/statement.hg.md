**Tiles ke triangle ki row `n` ki tile `k` ka number batao, modulo `1000000007`.**

- Row `i` (`0` se `n` tak) me `i + 1` tiles hain, number `0` se `i`.
- Dono tirche **kinaron** par, jab `i ≥ 1`: row `i` ki tile `0` par `left[i]` aur row `i` ki tile `i` par `right[i]`. Sabse upar wali tile par `0` hai.
- Baaki har tile par **theek upar wali do tiles ka sum** aata hai: row `i` ki tile `j` = row `i − 1` ki tile `j − 1` + tile `j`.

Function `wallTile(n, k, left, right)` likho (Python aur C me: `wall_tile`).
