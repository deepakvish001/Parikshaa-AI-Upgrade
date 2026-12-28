Ek mithai ki dukaan ek chhota model train karti hai jo grey photo dekh kar mithai ka naam bataye. Model sirf ek kone ko na ghoorta rahe, isliye har training photo mein ek **box** kisi aur cheez se bhara jaata hai.

Photo $i$ ka apna box hai: beech ki row $r$, beech ka column $c$, height $h$ aur width $w$. Box mein rows $r - \lfloor h/2 \rfloor$ se shuru hokar $r - \lfloor h/2 \rfloor + h$ se pehle tak hain. Columns ka bhi yahi niyam hai, $c$ aur $w$ ke saath. Box ka jo hissa **photo ke baahar ho, wo kaat diya jaata hai**.

Do modes hain:

- `swap`: box ke andar ke pixels **partner** photo ki unhi jagahon se aate hain, jaisi wo kisi bhi badlaav se pehle thi. Label do classes ka mix ban jaata hai:

$$\text{target}_i = (1 - s_i) \cdot \text{onehot}(y_i) + s_i \cdot \text{onehot}(y_{\text{partner}})$$

  Yahan $y$ photo ki class hai, $\text{onehot}$ zeros ki row hai jisme class ki jagah 1 hai, aur $s_i$ photo ke pixels ka wo hissa hai jo sach mein partner se aaya.
- `cover`: box ke andar ke pixels `fill` ban jaate hain. Target photo ki apni class ki seedhi one-hot row hi rehta hai.

**`patch_photos(photos, labels, classes, partner, boxes, mode, fill)` likho.** `photos` ka shape `(n, height, width)` hai, `labels` aur `partner` ka `(n,)`, aur `boxes` ka `(n, 4)`, jiske columns $r, c, h, w$ hain. Nayi photos return karo, shape `photos` jaisa, aur targets, shape `(n, classes)`. Inputs ko mat badalna.
