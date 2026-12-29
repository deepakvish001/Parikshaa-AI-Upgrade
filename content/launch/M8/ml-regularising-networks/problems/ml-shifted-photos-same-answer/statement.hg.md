Har photo ke kai **views** banao, har ek ko linear model se score karo aur chances ka average lo.

`height` by `width` photo ka ek view is order mein banta hai:

1. Chaaron taraf zeros ki `pad` rows aur columns lagao.
2. `height` by `width` ki window kaato jiska top left pixel **padded** photo ki row `top`, column `left` ho, 0 se.
3. `flip` 1 ho to window ko left se right mirror karo.

Har photo ke `views` triples `top, left, flip` hain.

View ke pixels, row ke baad row, ek row $v$ banate hain. Class $k$ ke weights $w_k$ aur bias $b_k$ hain:

$$s_k = w_k \cdot v + b_k, \qquad p_k = \frac{\exp(s_k)}{\sum_j \exp(s_j)}$$

Photo ka jawab uske views par chances $p_k$ ka seedha **average** hai. Scores hazaaron aur upar ho sakte hain.

**`photo_views(photos, pad, starts, flips, weights, bias)` likho.** `photos` `(n, height, width)`, `starts` `(n, views, 2)` `top` aur `left` ke saath, `flips` `(n, views)`, `weights` `(classes, height * width)`, `bias` `(classes,)`. Saare views `(n, views, height, width)` aur average chances `(n, classes)` return karo. Inputs ko mat badalna.
