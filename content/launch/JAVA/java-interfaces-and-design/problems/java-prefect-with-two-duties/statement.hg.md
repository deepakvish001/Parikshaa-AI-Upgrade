Ek school mein do prefects hain, number `1` aur number `2`. Har ek ghanti bajata hai aur attendance register bhi rakhta hai. Program mein ye do interfaces hain:

- `Ringer`: `int ring()` ek baar ghanti bajata hai aur lautaata hai ki is prefect ne kitni baar bajayi. `default String duty()` `"bell@"` aur uske baad aaj ka gate lautaata hai, jo program input se padhta hai.
- `Keeper`: `boolean mark(int roll)` ek roll number mark karta hai aur `true` tabhi lautaata hai jab is prefect ne use pehle mark na kiya ho. `int present()` lautaata hai ki is prefect ne kitne alag rolls mark kiye. `default String duty()` `"register@"` aur uske baad aaj ka room lautaata hai, wo bhi input se padha jaata hai.

**Class `Prefect` likho**, jo dono ko implement kare. Uska `duty()` dono default duties ko `+` se jod kar lautaaye, bell wali pehle.

Program do prefects banata hai aur har ek ko `Ringer` aur `Keeper` dono ki tarah use karta hai.
