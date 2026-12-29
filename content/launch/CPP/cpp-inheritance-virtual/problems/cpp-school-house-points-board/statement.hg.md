`PrefectBoard` likho, `HouseBoard` ki public child, jo house ka score badhaye ya ghataye par use `0` se `100` ke beech rakhe.

`HouseBoard` likhi hui hai: **protected** member `points`, jise `HouseBoard(int start)` set karta hai aur `total()` padhta hai; badalne ka tareeka nahi.

- `PrefectBoard(int start)`;
- `void award(int x)`: `x` jodo, `100` se upar nahi;
- `void fine(int x)`: `x` ghatao, `0` se neeche nahi;
- `int lost() const`: `100` ki limit ki wajah se `award` ke kul kitne points jud nahi paaye.

Program har order `red` ya `blue` board par lagata hai, uska score `const HouseBoard&` se print karta hai, aur ant mein dono ka `lost()`.
