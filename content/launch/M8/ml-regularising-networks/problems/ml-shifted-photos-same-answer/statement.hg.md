Ek phal mandi grey photos se aam chhaantti hai, par camera kabhi poora sthir nahi rehta. Wahi aam, thoda khiska hua ya sheeshe mein dikhta hua, wahi jawab paana chahiye. Isliye model har photo ke kai **views** dekhta hai.

`height` by `width` pixels ki photo se ek view is kram mein banta hai:

1. Chaaron taraf `pad` rows aur columns ki zeros ki border lagao.
2. Purane size ki window kaato, `height` by `width`. Uska upar baayan pixel **padded** photo ki row `top`, column `left` hai, ginti 0 se.
3. `flip` 1 ho to window ko left se right palat do.

Har photo ke apne `views` triples `top, left, flip` hain.

Phir ek linear model har view ko score deta hai. View ke pixels, row ke baad row, ek lambi row $v$ bante hain. Class $k$ ke weights $w_k$ aur bias $b_k$ hain, aur

$$s_k = w_k \cdot v + b_k, \qquad p_k = \frac{\exp(s_k)}{\sum_j \exp(s_j)}$$

Photo ka jawab uske views par **chances** $p_k$ **ka seedha average** hai. Scores hazaaron mein ya usse bhi bade ho sakte hain.

**`photo_views(photos, pad, starts, flips, weights, bias)` likho.** Shapes: `photos` `(n, height, width)`, `starts` `(n, views, 2)` jisme `top` aur `left` hain, `flips` `(n, views)`, `weights` `(classes, height * width)` aur `bias` `(classes,)`. Saare views return karo, shape `(n, views, height, width)`, aur average chances, shape `(n, classes)`. Inputs ko mat badalna.
