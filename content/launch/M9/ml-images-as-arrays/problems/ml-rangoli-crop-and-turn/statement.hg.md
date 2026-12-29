Editing steps ki list photo par order mein lagao.

Photo `(H, W, C)` hai (grey ke liye `C` 1, colour ke liye 3).

**`edit_photo(photo, steps)` likho.** `steps` tuples ki list hai. Ek ke baad ek lagao, har step pichhle result par, aur final photo return karo.

- `("crop", top, left, h, w)`: **abhi wali** photo mein `h` × `w` box rakho jiska upar left pixel row `top`, column `left` par ho, 0 se. Box hamesha fit hota hai.
- `("mirror",)`: left aur right badlo.
- `("turn", k)`: `k` quarter turns **clockwise** ghumao; negative `k` ulti taraf. Ek clockwise turn ke baad top row right column ban jaati hai. `k = 0` kuch nahi badalta.
- `("pad", p, v)`: chaaron taraf `p` pixels chauda frame jodo, har number `v`.

`steps` khaali ho to photo waisi hi return karo. `photo` ko mat badalna.
