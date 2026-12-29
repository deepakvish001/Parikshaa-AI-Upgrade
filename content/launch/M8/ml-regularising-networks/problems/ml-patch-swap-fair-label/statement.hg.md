Har training photo mein ek box bharo aur uska target label banao.

Photo $i$ ka apna box hai: centre row $r$, centre column $c$, height $h$, width $w$. Usme rows $r - \lfloor h/2 \rfloor$ se $r - \lfloor h/2 \rfloor + h$ se pehle tak hain; columns $c$ aur $w$ ke saath usi rule se. **Photo ke bahar** wala hissa kat jaata hai.

Do modes:

- `swap`: box ke pixels **partner** photo ki unhi jagahon se aate hain, jaisi wo kisi badlav se pehle thi. Label do classes milata hai:

$$\text{target}_i = (1 - s_i) \cdot \text{onehot}(y_i) + s_i \cdot \text{onehot}(y_{\text{partner}})$$

  $y$ photo ki class hai, $\text{onehot}$ zeros ki row jisme class par 1, aur $s_i$ photo ke pixels ka wo hissa jo sach mein partner se aaya.
- `cover`: box ke pixels `fill` ban jaate hain. Target photo ki apni one-hot row hi rehti hai.

**`patch_photos(photos, labels, classes, partner, boxes, mode, fill)` likho.** `photos` `(n, height, width)`, `labels` aur `partner` `(n,)`, `boxes` `(n, 4)` columns $r, c, h, w$ ke saath. Naye photos (`photos` ke shape mein) aur targets `(n, classes)` return karo. Inputs ko mat badalna.
