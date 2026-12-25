Railway yard mein coach apni seats ki ginti register mein **usi pal likhta hai jab `Coach` ka constructor chal raha hota hai**, `capacity()` call karke. Subclasses us call ka jawab apne method se dete hain, chahe unke apne fields abhi taiyaar na hon.

**`Coach`, `SleeperCoach`, `ChairCoach` aur `Yard` likho.**
- `Coach(int rows)` `rows` ko field mein rakhta hai, phir `capacity()` ko field `int first` mein. Ye baad mein kabhi nahi badalta.
- `Coach.capacity()` `rows * 4` hai.
- `SleeperCoach(int rows, int berths) extends Coach` mein field `int side = 6;` hai (`final` nahi, declaration par set) aur field `berths` jo uska constructor set karta hai. Capacity: `rows * side + berths`.
- `ChairCoach(int rows, int removed) extends Coach` mein field `removed` hai jo uska constructor set karta hai. Capacity: `rows * 5 - removed`.
- `change(int x)` `berths` ya `removed` badalta hai; plain coach par kuch nahi karta.
- `Yard` mein `add(Coach c)`, `Coach get(int i)` (1 se ginti), `void change(int i, int x)` aur `long gained()` hain, jahan ye sab coaches ke `capacity() - first` ka sum hai.
