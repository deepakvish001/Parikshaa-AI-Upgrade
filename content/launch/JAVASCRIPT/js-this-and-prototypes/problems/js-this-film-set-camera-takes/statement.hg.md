Ek film set par `n` cameras hain. Har camera object mein `name`, achhe `takes` ki ginti (shuru mein `0`) aur `left` hai, yaani film ke bache hue seconds.

**Functions `shoot(seconds)` aur `report()` likho.** Program yahi do functions har camera par lagata hai aur unhe `camera.shoot(s)` aur `camera.report()` ki tarah call karta hai.

- `shoot(seconds)`: agar `seconds` zyada se zyada `left` ke barabar hai, to `left` mein se `seconds` ghatao, `takes` mein `1` jodo aur naya `takes` return karo. Warna kuch mat badlo aur `-1` return karo.
- `report()`: string `name takes left` return karo, ek ek space ke saath.

Program camera ko copy bhi kar sakta hai: copy ko naya name milta hai, wo usi `takes` aur `left` se shuru hoti hai, aur phir alag chalti hai.
