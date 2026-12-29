Dukaan se har ghar tak ki Manhattan distance lautao.

Jagah `d` numbers ki list hai, metres me (east, north, height waghera). Ek baar me ek hi disha me chal sakte ho, to har disha ka poora farak chalna padta hai. Dukaan $s$ aur ghar $i$ ($h_{i1}, \ldots, h_{id}$) ke liye:

$$w_i = \sum_{j=1}^{d} |h_{ij} - s_j|$$

$|h_{ij} - s_j|$ bina sign ka farak hai, aur $j$ `d` dishaon par chalta hai.

**`lane_walks(shop, homes)` likho.** `shop` lambai `d` ka 1-D float array hai. `homes` `n` rows aur `d` columns ka 2-D float array hai, **har row ek ghar**.

**Lambai `n` ka 1-D array return karo: har ghar tak ki walk, rows ke order me.** Dukaan par hi ghar ho to walk 0. Inputs ko mat badalna.

Aas paas ka program cases padhta hai aur results print karta hai.
