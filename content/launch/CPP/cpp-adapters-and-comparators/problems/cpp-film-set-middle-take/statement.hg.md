**Class `Reel` likho** jo beech wala take bataye. Takes ko shoot order mein `1, 2, 3, ...` number milte hain, har ek ki ek rating. Rakhe takes ko line mein lagao, sabse kam rating pehle; **barabar rating: chhota take number pehle**. `m` takes hon to **beech wala take** position `(m + 1) / 2` (neeche round) par hai, `1` se ginkar.

**Class `Reel` likho**:
- `void shoot(int rating)`: agla take shoot karo.
- `void scrap(int take)`: ek take phenk do.
- `void rate(int take, int rating)`: ek take ko nayi rating do.
- `int middle()`: beech wale take ka number, koi take na ho to `-1`.

Agar wo take kabhi shoot nahi hua ya pehle hi scrap ho chuka hai to `scrap` aur `rate` kuch nahi karte.
