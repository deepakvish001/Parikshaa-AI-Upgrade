**Function `ride_table(height, low, high)` likho jo shape `(m, n)` ka bool array lautaye**, jisme cell `(i, j)` tab `True` ho jab `height[i]` cm wala bachcha `i` jhoole `j` par baith sake: height **`low[j]` se `high[j]` tak ho, dono shaamil**.

`height` ki shape `(m,)` hai, aur `low` aur `high` ki `(n,)`. Sabka dtype `int64` hai. Inhe mat badlo. Agar `low[j] > high[j]` ho to us jhoole par koi nahi baith sakta.
