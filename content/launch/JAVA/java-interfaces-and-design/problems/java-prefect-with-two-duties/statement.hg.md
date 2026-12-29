Class `Prefect` likho, jo `Ringer` aur `Keeper` dono implement kare.

- `Ringer`: `int ring()` ek baar bajata hai aur is prefect ne kitni baar bajaya wo lautata hai. `default String duty()` `"bell@"` aur aaj ka gate (program ka padha word) deta hai.
- `Keeper`: `boolean mark(int roll)` roll number mark karta hai aur `true` tabhi jab is prefect ne pehle mark na kiya ho. `int present()` is prefect ke alag marked rolls. `default String duty()` `"register@"` aur aaj ka room (wo bhi padha hua) deta hai.

Iska `duty()` dono default duties ko `+` se jod kar de, bell wali pehle.

Program do prefects, number `1` aur `2`, banata hai aur har ek ko `Ringer` aur `Keeper` dono ki tarah use karta hai.
