Boxes ko teen formats ke beech convert karo, image tak clip karte hue.

- `corners`: `x1, y1, x2, y2`, left, top, right, bottom edges
- `centre`: `cx, cy, w, h`, beech ka point, width, height
- `corner_size`: `x1, y1, w, h`, left aur top edges, width, height

$x$ right badhta hai, $y$ neeche.

$$c_x = x_1 + \frac{w}{2}, \quad c_y = y_1 + \frac{h}{2}, \quad w = x_2 - x_1, \quad h = y_2 - y_1$$

**`convert_boxes(boxes, have, want, width, height)` likho.** `boxes` `(n, 4)` float hai, form `have` mein. Har box ke liye:

1. Uske chaar edges nikaalo.
2. `x1`, `x2` ko 0 … `width` aur `y1`, `y2` ko 0 … `height` mein clip karo.
3. Clip hue box mein `x2 - x1 <= 0` ya `y2 - y1 <= 0` ho to wo **empty** hai: uski row chaar zeros.
4. Warna clip hua box form `want` mein likho.

Naya `(n, 4)` array aur `n` flags ka 1-D array (non-empty box ke liye true), usi order mein, return karo. Input width ya height negative ho sakti hai; steps tab box ko empty banate hain. `boxes` ko mat badalna.
