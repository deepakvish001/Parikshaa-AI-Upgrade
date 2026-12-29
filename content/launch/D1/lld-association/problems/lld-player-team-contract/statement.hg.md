**`Player`, `Team` aur `Contract` classes likho**, taaki player aur team ka link apne saath season aur fee rakh sake.

`Contract` hi link hai. Jab `Team` kisi player ko sign karti hai tab use banati hai. Uske paas `player()`, `team()`, `season()`, `fee()` hain, aur:

- `changeFee(fee)`: nayi fee rakhta hai aur true return karta hai. Agar isse team ki us season ki fees budget se zyada ho jaayein, to false return karta hai aur kuch nahi badalta.

`Team(name, budget)`:

- `name()`, `budget()`. Budget **har season ke liye alag** hai.
- `sign(player, season, fee)` ek word return karta hai. `taken`: player ka us season mein kisi bhi team ke saath contract hai. `budget`: season ki fees budget se zyada ho jaayengi. `ok`: contract ban gaya. `taken` pehle dekhte hain.
- `cancel(player, season)` contract khatam karta hai. True return karta hai, ya false jab player ka is team ke saath us season mein contract nahi hai.
- `contracts(season)`: us season ke `Contract` objects, sign hone ke kram mein.
- `spent(season)`: unki fees ka jod.

`Player(name)`:

- `name()`.
- `contractIn(season)`: us season ka `Contract` object, ya null.
- `contracts()`: player ke saare contracts, season ke kram mein, sabse pehla season pehle.
- `earned()`: unki fees ka jod.

Kuch bhi badle, player aur team dono ko ek hi baat batani chahiye. Tum apne methods bhi jod sakte ho.

Python mein methods ke naam `change_fee` aur `contract_in` hain. Null Python mein `None` aur C++ mein `nullptr` hai.
