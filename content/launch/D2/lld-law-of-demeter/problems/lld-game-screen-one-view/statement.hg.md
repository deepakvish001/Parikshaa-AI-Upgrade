**`Screen` aur `Game` ko saaf karo**, taaki screen sirf ek object se pooche, aur bag ka dhaancha badle to screen ko pata bhi na chale.

Tumhare editor mein screen game, player, room aur bag tak khodta jaata hai. Bag ek bina seema ki list tha. Ab usme **pockets** hain, aur program recorded games ki screens bhi dikhata hai.

`GameView` interface diya hua hai: `place()`, `health()`, `foes()` (yahan kitne foes), `exits()` (bagal ke rooms), `items()` (bag mein kaun si cheezein), `carried(item)` (ek cheez ke kitne), `freePockets()`. Dono lists alphabetical hain aur caller ki hain, wo unhe badal sakta hai.

`Game(start, pockets, size)` ek `GameView` hai. Player room `start` mein health `20` aur khaali bag ke saath khada hai.

- `addRoom(name)`: room pehle se ho to false.
- `link(a, b)`: ek darwaza, dono taraf khula. Room anjaan ho, `a` hi `b` ho, ya darwaza pehle se ho to false.
- `addFoe(room, power)`: room anjaan ho to false.
- `walk(room)`: yahan se darwaza ho to wahan jaata hai, warna false.
- `pick(item, count)`: jitne aa sakein utne daalta hai aur wahi ginti return karta hai. Ek pocket mein ek hi cheez, zyada se zyada `size` nag. Har cheez hamesha kam se kam pockets leti hai.
- `drop(item)`: ek nag nikaalta hai; na ho to false.
- `fight()`: yahan foe na ho to false. Jo foe pehle joda gaya wo haarkar chala jaata hai. Bag mein `shield` ho to ek kharch hota hai; warna health foe ki power jitni girti hai, `0` se neeche nahi.

Health `0` par game khatam: `walk` aur `fight` false return karte hain, `pick` `0`; `drop` ab bhi chalta hai.

`Screen(view)` kisi bhi `GameView` ke saath chalta hai aur hamesha abhi ki haalat dikhata hai:

- `top()`: `<place> <health> hp <foes> foes`
- `bag()`: har cheez ke liye `<item> <count>`, phir `free <n>`, beech mein comma aur space
- `doors()`: exits space se jude hue, koi na ho to `-`
- `advice()`, jo pehle fit ho: health `0` par `over`; foes na hon to `safe`; `shield` ho to `fight`; exit ho to `leave`; `trapped`

Python mein naam `free_pockets`, `add_room` aur `add_foe` hain.
