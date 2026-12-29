Do child nodes ka best cut nikaalo, sirf chhote wale ke loans padhkar aur bade wale ko ghatakar.

Features **bin** numbers `0` se `B - 1` hain. Parent ki table `table[f, b]` mein feature `f` ke bin `b` wale loans par teen jod hain: slopes $g$, bends $h$, aur loans ki ginti. Tumhe **chhote child** ke loans bhi milte hain: `(m, d)` shape ka `bins`, aur `m` lambai ke `g`, `h`. Parent ke baaki saare loans **bade child** mein hain.

Cut `(f, b)` loan ko left bhejta hai jab feature `f` ka bin `<= b` ho, `b` `0` se `B - 2`. $G$, $H$ child ke jod, L aur R dono taraf, aur $\lambda$ = `lam`:

$$\text{gain} = \frac{G_L^2}{H_L + \lambda} + \frac{G_R^2}{H_R + \lambda} - \frac{G^2}{H + \lambda}$$

**`two_best_cuts(table, bins, g, h, lam, low)` likho.** `table` ka shape `(d, B, 3)` hai. **Do tuples `(gain, f, b)` return karo**, pehle chhote child ka, phir bade ka.

- Cut tabhi allowed jab dono taraf kam se kam `low` loans hon.
- Sabse bade se `1e-9` se kam farak wale gains barabar: sabse chhota `f`, phir sabse chhota `b`.
- Kisi allowed cut ka gain `1e-9` se upar na ho to us child ke liye `(0, -1, -1)`.

Inputs mat badalna.
