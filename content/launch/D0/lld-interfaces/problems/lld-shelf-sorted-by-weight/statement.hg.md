**`Parcel`, `Sack`, `Crate` aur `Shelf` classes likho**, taaki courier ki dukaan kisi bhi class ki cheezon ko wazan se list kar sake.

`Weighed` interface diya hua hai. `name()` cheez ka naam deta hai, aur `grams()` uska wazan **is waqt ka**.

- `Parcel(name, grams)`: wazan `grams`.
- `Sack(name, kilos)`: wazan `kilos` guna 1000 gram.
- `Crate(name, bottles, each)`: wazan `bottles` guna `each`, aur crate ke 500 gram alag se.

`Shelf()` khaali shuru hoti hai aur uske teen methods hain:

- `add(item)`: ek cheez shelf par rakhta hai.
- `names()`: saari cheezon ke naam deta hai, **sabse halki pehle**. Do ka wazan barabar ho to jo pehle add hui wo pehle.
- `heaviest()`: sabse bhaari cheez ka naam deta hai. Kai barabar bhaari hon to wo jo pehle add hui. Khaali shelf khaali text `""` deti hai.

Tumhari classes ke aas paas ke program ke paas chauthi class hai, `Bucket`. Balti mein paani **shelf par rakhe rakhe** daala ja sakta hai, isliye uska wazan badalta hai. Tumhari shelf uske baad bhi sahi honi chahiye, aur "pehle add hui" ka matlab hamesha `add` calls ka kram hai.
