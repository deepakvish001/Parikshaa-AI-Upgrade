Marks ke 1-D array se ek column table aur ek row table banao.

Shape `(3,)` wale array, jaise `[64, 71, 58]`, me sirf **ek axis** (ginne ki ek disha) hai. Ye na row hai na column, kyunki table ko do axes chahiye. `(3,)` ek item wala tuple likhne ka Python ka tareeka hai.

- **Column** yaani `n` rows, har ek me 1 mark, shape `(n, 1)`.
- **Row** yaani 1 row me `n` marks, shape `(1, n)`.

**`column_and_row(marks)` likho.** `marks` shape `(n,)` ka poore numbers wala 1-D array hai.

**Do arrays return karo: pehle shape `(n, 1)` ka column, phir shape `(1, n)` ki row.** Dono me wahi marks usi order me hain. `marks` waisa hi rehna chahiye.

Aas paas ka program cases padhta hai aur dono arrays ki shape aur marks print karta hai.
