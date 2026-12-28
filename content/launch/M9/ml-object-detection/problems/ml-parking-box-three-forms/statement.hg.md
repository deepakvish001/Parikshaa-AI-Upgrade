Parking lot ke upar laga camera har car ke chaaron taraf ek box banata hai. Alag alag program usi box ko alag tarah se likhte hain:

- `corners`: `x1, y1, x2, y2`, yaani left, top, right aur bottom kinare
- `centre`: `cx, cy, w, h`, yaani beech ka point, phir width aur height
- `corner_size`: `x1, y1, w, h`, yaani left aur top kinare, phir width aur height

Yahan $x$ daayein taraf badhta hai aur $y$ neeche ki taraf. Beech ka point left kinare se aadhi width door hai:

$$c_x = x_1 + \frac{w}{2}, \quad c_y = y_1 + \frac{h}{2}, \quad w = x_2 - x_1, \quad h = y_2 - y_1$$

**`convert_boxes(boxes, have, want, width, height)` likho.** `boxes` ek `(n, 4)` float array hai jo `have` form mein likha hai. Har box ke liye:

1. Uske chaaron kinare nikalo.
2. Unhe image tak clip karo: `x1` aur `x2` ko 0 se `width` ki range mein lao, aur `y1` aur `y2` ko 0 se `height` ki range mein.
3. Agar clip kiye box mein `x2 - x1 <= 0` ya `y2 - y1 <= 0` hai, to wo **khaali** hai: jawab mein uski row chaar zero hai.
4. Warna clip kiye box ko `want` form mein likho.

Do cheezein return karo: naya `(n, 4)` array, aur `n` flags ka 1-D array, jo khaali na hone wale box ke liye true hai. Boxes ka kram wahi rakho. Input mein width ya height negative ho sakti hai; tab yahi steps box ko khaali bana dete hain. `boxes` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
