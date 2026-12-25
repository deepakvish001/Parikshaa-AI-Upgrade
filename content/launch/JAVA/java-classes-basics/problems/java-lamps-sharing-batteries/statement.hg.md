Ek film set par `m` batteries aur `n` lamps hain. Har battery shuru mein full hai. Har lamp ek battery mein laga hai, aur **kai lamps ek hi battery use kar sakte hain**.

**Classes `Battery` aur `Lamp` likho.**

- `new Battery(int capacity)` `capacity` units se shuru hoti hai. `int left()` abhi ke units batata hai.
- `boolean take(long amount)`: agar kam se kam `amount` units bache hain to unhe nikaalo aur `true` return karo; warna kuch mat nikaalo aur `false` return karo.
- `void charge(int units)` units jodta hai, par capacity se upar kabhi nahi.
- `new Lamp(Battery battery, int draw)`: lamp ek minute mein `draw` units leta hai.
- `boolean shoot(int minutes)` apni battery se `draw × minutes` units leta hai, ya poore ya kuch nahi.
- `void plugInto(Battery battery)` lamp ko doosri battery mein lagata hai. `int left()` lamp ki battery ke bache units batata hai.

Classes ke aas paas ka program likha hua hai.
