Ek film set par `n` cameras hain. Har camera ke **paas** ek battery aur ek memory card hota hai. Battery nikaal kar doosre camera mein lagayi ja sakti hai, aur uska charge uske saath jaata hai.

**Classes `Battery`, `Card` aur `Camera` likho.**

- `Battery()` full shuru hoti hai, `level` `100` ke barabar. `charge(x)` `x` jodta hai, par `level` `100` se upar kabhi nahi jaata.
- `Card(size)` khali shuru hota hai. Wo `size` aur `used` rakhta hai, aur usme property `free` hai jo `size - used` ke barabar hai.
- `Camera(size, drain)` **apni khud ki** `Battery` aur `Card` banata hai aur unhe `battery` aur `card` attributes mein rakhta hai.
- `camera.shoot(m)` ko `m * drain` units battery aur card par `m` free minutes chahiye. Battery kam ho to `"low battery"` return karta hai, warna card kam ho to `"card full"`, warna `"ok"`. Sirf `"ok"` wala shot kuch badalta hai.
- `camera.charge(x)` us battery ko charge karta hai jo abhi camera mein lagi hai. `camera.format()` card khali karta hai.
- `camera.status()` tuple `(battery level, free minutes)` return karta hai.

Classes ke aas paas ka program likha hua hai. Wo do cameras ke `battery` attributes ko seedha swap bhi karta hai.
