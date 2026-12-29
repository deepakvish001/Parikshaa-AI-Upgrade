Shelf ke har price ko **0 se 1** tak ke number mein scale karo: sabse sasta 0, sabse mehnga 1, aur baaki beech mein apni jagah par.

$$v_i = \frac{x_i - x_{\text{min}}}{x_{\text{max}} - x_{\text{min}}}$$

$x_i$ item $i$ ka price hai, $x_{\text{min}}$ shelf ka sabse chhota price, $x_{\text{max}}$ sabse bada, aur $v_i$ naya number.

**`zero_to_one(prices)` likho.** `prices` 1-D float array hai. Usi lambai aur usi kram ka **naya float array return karo**. Saare prices barabar hon to har naya number `0` hai. `prices` mat badalna.

NumPy array apni saari values par ek saath kaam karta hai. Agar `a` array hai, to `a - 3` har value se 3 ghatata hai aur `a / 2` har value aadhi karta hai, bina loop ke. `a.min()` sabse chhoti value hai aur `a.max()` sabse badi.
