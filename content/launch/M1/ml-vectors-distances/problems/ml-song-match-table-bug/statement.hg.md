`match_table(x, y)` ko theek karo taaki wo sahi cosine similarity lautaye aur inputs ko na chhede.

Har listener aur gaana same `d` numbers se describe hota hai. Listener $i$ aur gaane $j$ ka match row $x_i$ aur row $y_j$ ke beech cosine hai:

$$S_{ij} = \frac{x_i \cdot y_j}{\|x_i\| \cdot \|y_j\|}$$

Editor wala program bina error ke chalta hai, par:

- Kuch matches 1 se upar hain, aur do guna zor se bajaye gaane ka score badal jaata hai.
- Table banne ke baad listeners aur gaanon ke rakhe numbers badal chuke hote hain.

**Galti dhundo aur `match_table(x, y)` theek karo.** `x` shape `(m, d)` ka float array hai aur `y` shape `(k, d)` ka.

**Shape `(m, k)` ki table return karo.** Sirf zeros wali row sab se `0` match karti hai. Inputs bilkul waise hi rehne chahiye.

Aas paas ka program cases padhta hai, table print karta hai aur check karta hai ki inputs bache.
