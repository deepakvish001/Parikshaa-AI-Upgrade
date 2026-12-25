School ka ek house apna score board par rakhta hai. Class `HouseBoard` likhi hui hai. Usmein `points` ek **protected** member hai, constructor `HouseBoard(int start)` use set karta hai, aur `total()` use padhta hai. Score badalne ka usmein koi tareeka nahi hai.

**Class `PrefectBoard` likho, jo `HouseBoard` ki public child ho**, jismein:
- constructor `PrefectBoard(int start)`;
- `void award(int x)`: `x` jodo, par score kabhi `100` se upar na jaaye;
- `void fine(int x)`: `x` ghatao, par score kabhi `0` se neeche na jaaye;
- `int lost() const`: `award` mein maange gaye kitne points `100` ki limit ki wajah se jud nahi paaye, kul milakar.

Program do boards banata hai, `red` aur `blue`, har order ek board par lagata hai aur us board ka score `const HouseBoard&` se print karta hai. Aakhir mein dono ka `lost()` print karta hai.
