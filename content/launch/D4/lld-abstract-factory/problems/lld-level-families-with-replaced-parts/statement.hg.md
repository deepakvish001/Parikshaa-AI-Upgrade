**`ForestKit`, `SnowKit`, `LevelKit` aur `Room` classes likho**, taaki game ka level apne parent se poori duniya le aur sirf wahi hisse badle jo use chahiye.

Chaar interfaces diye hue hain:

- `Enemy`: `name()`, aur `hit(force)`, jo uski strength se `force` ghataata hai aur bachi hui strength return karta hai, `0` se neeche kabhi nahi. Jiske paas `0` bacha wo enemy haar gaya.
- `Ground`: `name()`, aur `force(damage)`, wo force jo player ke `damage` se maarne par pahunchti hai.
- `Prize`: `name()` aur `coins()`.
- `WorldKit`: `makeEnemy()`, `makeGround()` aur `makePrize()`. Har call ek naya object return karta hai.

| | enemy, strength | ground, force | prize, coins |
|---|---|---|---|
| `ForestKit()` | `wolf`, 30 | `grass`, poora damage | `honey`, 10 |
| `SnowKit()` | `bear`, 50 | `ice`, uska aadha, neeche round karke | `gem`, 25 |

`LevelKit(parent)` bhi ek `WorldKit` hai. Uska parent koi bhi `WorldKit` ho sakta hai, doosra `LevelKit` bhi.

- Shuru mein wo wahi banata hai jo uska parent **call ke waqt** banata hai. Parent baad mein badle to level bhi saath badalta hai.
- `replaceEnemy(kit)`, `replaceGround(kit)`, `replacePrize(kit)`: ab se ye ek hissa `kit` banayegi. Baaki hisse, parent aur khud `kit` nahi badalte. Doosra replacement pehle ki jagah le leta hai.
- `restoreEnemy()`, `restoreGround()`, `restorePrize()`: ye ek hissa phir parent se aata hai.

`Room(kit)` pehle apna ground banata hai aur phir pehla enemy, dono turant. Ye ground wo hamesha rakhta hai.

- `look()` do naamon ki list return karta hai: enemy aur ground.
- `hit(damage)` enemy ko us force se maarta hai jo ground aage jaane deta hai. Strength bachi ho to enemy ka naam aur strength return karta hai, jaise `wolf 12`. Enemy haar jaaye to room apni kit se ek prize leta hai, phir apni kit se agla enemy banata hai, aur `wolf beaten honey` jaisa text return karta hai.
- `coins()` is room mein jeete gaye saare prizes ke coins ka jod return karta hai.

Program ke paas apna ek `WorldKit` bhi hai. Python mein methods ke naam `make_enemy`, `replace_enemy`, `restore_enemy` waghera hain.

Python mein methods ke naam `make_ground`, `make_prize`, `replace_ground`, `replace_prize`, `restore_ground` aur `restore_prize` hain.
