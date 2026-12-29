**Saari kyaariyon ko theek `k` kyaariyon ke connected hisson me baantne ke fences ka sabse kam daam batao, ya `-1`.** Bagaan `n` rows aur `m` columns ka grid hai. Har cell **kyaari** (`.`) ya **chattaan** (`#`).

- Har kyaari theek ek hisse me.
- Har hisse me theek `k` kyaariyan.
- Har hissa usi hisse ki side-by-side kyaariyon se **connected**.

Alag hisson ki side-by-side kyaariyon ke beech fence chahiye, apne daam ke saath. Chattaan ke paas ya kinaare par nahi.

`fenceCost(n, m, k, estate, right, down)` likho (Python aur C me: `fence_cost`) jo ye daam lautaye. `right[i][j]` `(i, j)` aur `(i, j + 1)` ke beech ka daam, `down[i][j]` `(i, j)` aur `(i + 1, j)` ke beech ka. Chattaan ke paas ke daam diye hain par kabhi nahi lagte.
