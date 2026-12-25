Ek bagh rows ki list `rows` hai; har ped par kuch fal hain, aur saari rows barabar lambi hain. Walker pedon ko saanp jaise raaste mein ginta hai: row 1 left se right, row 2 right se left, row 3 left se right, aur aage bhi. Kai mazdoor **ek saath** chalte hain, har ek apni jagah par.

**`Orchard(rows)` aur uske walkers ki class likho.** `iter(orchard)` ek naya walker de jo pehle ped se shuru ho. Walker mein:

- `__next__`: agle ped ke fal; koi ped na bache to `StopIteration` raise kare.
- `__iter__`: walker khud ko return kare.
- `peek()`: abhi `__next__` jo deta wo, bina aage badhe, ya `-1` agar ped nahi bacha.

Bagh zinda hai: fal ki ginti badalti hai aur usi list mein nayi rows judti hain. Walker ye dekhta hai. Par jis walker ne ek baar `StopIteration` raise kiya wo hamesha ke liye khatam: nayi rows ke baad bhi `peek()` `-1` de. Sirf `peek` ka `-1` use khatam nahi karta.

Aas paas ka program likha hua hai.
