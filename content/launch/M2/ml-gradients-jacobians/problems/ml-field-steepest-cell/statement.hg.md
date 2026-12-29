Grid ki heights se har point par east aur north slopes nikaalo aur sabse steep point dhundo.

`H[i, j]` row `i`, column `j` ki height hai. Ek column aage `dx` metres **east**; ek row aage `dy` metres **north** (row 0 south kinara).

Kisi disha ki slope:

- **dono** taraf padosi ho to: agli height minus pichhli, unke beech ki doori se divide;
- row ya column ke **end** par: wahi point khud aur uske eklaute padosi ke saath;
- us disha me ek hi point ho to `0`.

**Steepness** hai

$$s = \sqrt{g_x^2 + g_y^2}$$

**`field_slopes(H, dx, dy)` likho.** `H` shape `(r, c)` ka float array hai.

**Chaar cheezein return karo:** `gx` (east slopes) aur `gy` (north slopes), shape `(r, c)` ke float arrays, phir sabse steep point ki row aur column. `0.000000001` se kam farak wali steepness barabar; sabse chhoti row, phir sabse chhota column lo. Inputs ko mat badalna.

Aas paas ka program cases padhta hai aur results print karta hai.
