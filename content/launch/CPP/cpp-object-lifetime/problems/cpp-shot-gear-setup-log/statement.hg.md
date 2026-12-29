Classes `Gear` aur `Shot` likho, jo film gear ka har setup, copy aur pack hona print karein.

`Gear g(kind, id)` ek letter aur number leta hai. Banne par `+`, phir letter aur number print karta hai, jaise `+L7`. Copy hone par naya object `*L7` print karta hai. Marne par `-L7`. Har line alag. `Gear::onSet()` static function hai: abhi zinda `Gear` objects, copies samet.

`Shot s(id)` ke teen `Gear` members hain: light `L`, camera `C` aur mic `M`, sab us `id` ke, set up order light, camera, mic.

- Teeno ready hone ke baad constructor `ready` aur id print karta hai.
- Marta hua shot pehle `wrap` aur id print karta hai, tab gear pack hota hai, mic sabse pehle.
- Shot ki copy teeno members copy karti hai aur khud kuch print nahi karti; marne par kisi bhi shot jaisi hai.

Baaki likha hua hai: wo shots ko local objects, temporaries aur by-value copies ki tarah banata hai, aur kuch akele gear (kind `P`) store mein rakhta hai.
