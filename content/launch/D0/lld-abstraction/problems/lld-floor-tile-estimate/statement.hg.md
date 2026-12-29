**`SquareTile`, `RectTile` aur `Estimate` classes likho**, taaki ek hi estimate kisi bhi shape ki tiles jod sake.

Abstract class `Tile` di hui hai. Usme ek method hai, `area()`: ek tile ka area square centimetre mein. `Tile` ye nahi batati ki kaise, kyunki har shape ka apna tareeka hai.

- `SquareTile(side)`: iska area `side × side` hai.
- `RectTile(length, width)`: iska area `length × width` hai.
- `Estimate()` khaali shuru hota hai aur uske teen methods hain:
  - `add(tile, count)` aisi `count` tiles jodta hai. Ek hi shape kai baar jud sakti hai.
  - `totalArea()` saari tiles ka kul area deta hai, square centimetre mein. Kuch na juda ho to `0`.
  - `cost(price)` saari tiles ka kharcha rupaye mein deta hai. `price` ek square metre ka daam hai, yaani `10000` square centimetre ka. **Poore rupaye tak upar round ek hi baar karo, sabse ant mein**, har tile par nahi.

Poochhne se kuch nahi badalta: sawaal ke baad bhi tiles jud sakti hain.

Tumhari classes ke aas paas ke program ke paas apni ek teesri shape hai, `CornerTile`, ek square jiske ek kone se chhota square kata hua hai. Wo use baaki tiles ki tarah hi tumhare `Estimate` ko deta hai. Isliye `Estimate` sirf `area()` istemal kare.

Python mein method ka naam `total_area` hai.
