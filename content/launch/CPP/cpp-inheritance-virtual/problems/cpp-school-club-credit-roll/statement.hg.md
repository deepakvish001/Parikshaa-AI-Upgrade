`Member` ki teen public children likho, har school club ke liye ek, jo uske dono functions override karein.

Class `Member` likhi hui hai, jismein virtual functions `string club() const` aur `int credits(int hours) const` hain (hafte mein bitaye ghanton ke credits).

| class | `club()` | `credits(hours)` |
|---|---|---|
| `Sports` | `sports` | `3 * hours` |
| `Music` | `music` | `2 * hours`, aur `hours` `4` ya zyada ho to `5` aur |
| `Monitor` | `monitor` | hamesha `10`, par `hours` `0` ho to `0` |

Program saare members ko `Member*` ki ek list mein rakhta hai. Har sawaal ek member aur kuch ghante batata hai, aur program pointer se dono functions call karta hai.
