Class school ki deewar par tiles ka triangle paint kar rahi hai. Row `i` (`0` se `n` tak) me `i + 1` tiles hain, number `0` se `i`. Teacher dono tirche **kinaron** par numbers likhti hai: row `i` ki tile `0` par `left[i]` aur row `i` ki tile `i` par `right[i]`, jab `i ≥ 1`. Sabse upar wali tile par `0` hai.

Baaki har tile par **theek upar wali do tiles ka sum** aata hai: row `i` ki tile `j` = row `i − 1` ki tile `j − 1` + tile `j`.

**Row `n` ki tile `k` ka number batao, modulo `1000000007`.**

Function `wallTile(n, k, left, right)` likho (Python aur C me: `wall_tile`).
