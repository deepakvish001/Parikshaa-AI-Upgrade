Aisi camera class likho jiske **paas** ek battery aur ek memory card ho. Battery nikaal kar doosre camera me lagayi ja sakti hai, aur uska charge uske saath jaata hai.

**Classes `Battery`, `Card` aur `Camera` likho.**

- `Battery()` full shuru hoti hai, `level` `100` ke barabar. `charge(x)` `x` jodta hai, par `level` `100` se upar kabhi nahi jaata.
- `Card(size)` khaali shuru hota hai. Wo `size` aur `used` rakhta hai, aur usme property `free` hai jo `size - used` ke barabar hai.
- `Camera(size, drain)` **apni khud ki** `Battery` aur `Card` banata hai aur unhe `battery` aur `card` attributes me rakhta hai.
- `camera.shoot(m)` ko `m * drain` units battery aur card par `m` free minutes chahiye. Battery kam ho to `"low battery"` return karta hai, warna card kam ho to `"card full"`, warna `"ok"`. Sirf `"ok"` wala shot kuch badalta hai.
- `camera.charge(x)` us battery ko charge karta hai jo abhi camera me lagi hai. `camera.format()` card khaali karta hai.
- `camera.status()` tuple `(battery level, free minutes)` return karta hai.

Program `n` cameras banata hai aur do cameras ke `battery` attributes ko seedha swap bhi karta hai.
