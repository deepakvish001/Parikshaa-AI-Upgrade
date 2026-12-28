Ek pottery class apne pots ko load bana kar pakati hai, kyunki bhatti mein sab ek saath nahi aate. Training loop bhi apni rows ke saath yahi karta hai: unhe mile-jule order mein leta hai aur ek baar mein ek chhote load, yaani ek **batch**, se seekhta hai.

**`kiln_loads(x, y, order, size, keep_last)` likho.**

- `x` float array hai, shape `(n, d)`: har pot ki ek row. `y` ki shape `(n,)` hai: har row ka target.
- `order` ek array hai jisme row numbers `0` se `n - 1` tak pehle se mile-jule rakhe hain. Pehle row `order[0]` aati hai, phir row `order[1]`, aur aise hi aage.
- Har batch us order ki agli `size` rows leta hai. Ant mein `size` se kam rows bach sakti hain. `keep_last` `True` ho to unse ek aakhri, chhota batch banta hai. `False` ho to unhe chhod diya jaata hai.

Pairs `(xb, yb)` ki list return karo, har batch ka ek pair, order mein. `xb` ki shape `(rows, d)` hai, tab bhi jab batch mein ek hi row ho, aur `yb` ki shape `(rows,)`. List khaali ho sakti hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur har batch ka chhota summary print karta hai.
