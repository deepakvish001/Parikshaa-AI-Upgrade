Ek chhoti radio app har listener aur har gaane ko unhi `d` numbers se batati hai (kitna tabla, kitni flute, kitna tez, waghairah). Listener $i$ aur gaane $j$ ka match row $x_i$ aur row $y_j$ ke beech ka cosine hai: unka dot product, dono lambaiyon se divided.

$$S_{ij} = \frac{x_i \cdot y_j}{\|x_i\| \cdot \|y_j\|}$$

Editor wale program ko yahi table banana hai, aur wo bina error ke chalta hai. Par team ne do ajeeb baatein dekhi:

- Kuch matches 1 se upar hain, aur do guna zor se bajaye gaane ko alag score milta hai.
- Table banne ke baad listeners aur gaanon ke rakhe hue numbers pehle jaise nahi rehte.

**Galti dhoondho aur `match_table(x, y)` ko theek karo.** `x` shape `(m, d)` ka float array hai aur `y` shape `(k, d)` ka. Shape `(m, k)` ka table return karo. Jis row mein sirf zero hain, uska match sabke saath `0` hai. Inputs bilkul waise hi rehne chahiye.

Function ke aas paas ka program cases padhta hai, table print karta hai aur dekhta hai ki inputs waise hi rahe.
