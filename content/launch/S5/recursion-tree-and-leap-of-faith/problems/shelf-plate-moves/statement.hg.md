Shelf `src` par size `1` (sabse chhoti, upar) se `n` (sabse badi, neeche) tak `n` plates ka stack hai. Ise shelf `dst` par le jao, shelf `via` ko helper bana kar (shelves `A`, `B`, `C`):

- ek **move** me ek upar wali plate utha kar doosri shelf par rakhte ho;
- badi plate kabhi chhoti ke upar nahi.

Sabse kam moves wala theek ek hi tareeka hai. **`t` tests me se har ek ke liye us tareeke ke moves ki ginti, phir moves order me print karo**, har ek `plate x: P -> Q` (plate `x` shelf `P` se shelf `Q`).

Recursive function `movePlates(n, src, dst, via, moves)` likho (Python aur C me: `move_plates`) jo moves ko `moves` me jode aur unki ginti lautaaye. Chhoti call par bharosa karo: `movePlates(n - 1, ...)` `n - 1` chhoti plates hata sakta hai to plate `n` ke liye kya bacha?
