Ek kisaan ne khambon ki grid par apne khet ki height naapi hai. `H[i, j]` khambe ki row `i` aur column `j` par height hai. Ek **column** aage jaane par tum `dx` metre **east** jaate ho. Ek **row** aage jaane par `dy` metre **north** (row 0 dakshini kinara hai). Dono dooriyan alag ho sakti hain.

In heights se use har khambe par east aur north ka slope chahiye:

- Jis khambe ke us disha mein **dono** taraf padosi hain: agle khambe ki height minus pichhle khambe ki height, un dono ke beech ki doori se divide karke.
- Jo khamba row ya column ke **kinare** par hai: yahi hisaab khud us khambe aur uske iklaute padosi ke saath.
- Agar khet mein us disha mein ek hi khamba hai: slope `0` hai.

Khambe ki **steepness** uske gradient ki length hai:

$$s = \sqrt{g_x^2 + g_y^2}$$

**`field_slopes(H, dx, dy)` likho.** `H` shape `(r, c)` ka float array hai. Chaar cheezein return karo: `gx`, east slopes, aur `gy`, north slopes, dono shape `(r, c)` ke float arrays; phir sabse steep khambe ki row aur column. Jin steepness values mein `0.000000001` se kam farq ho wo barabar maani jaati hain; barabar walon mein sabse chhoti row lo, phir sabse chhota column. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
