`Coach`, `SleeperCoach`, `ChairCoach` aur `Yard` likho. `Coach` constructor `capacity()` call karke seats darj karta hai, to subclasses apne fields taiyaar hone se pehle hi jawab deti hain.

- `Coach(int rows)`: `rows` field mein rakho, phir `capacity()` field `int first` mein, jo baad mein nahi badalta.
- `Coach.capacity()` `rows * 4` hai.
- `SleeperCoach(int rows, int berths) extends Coach` mein `int side = 6;` (`final` nahi, declaration par set) aur constructor se set field `berths`. Capacity: `rows * side + berths`.
- `ChairCoach(int rows, int removed) extends Coach` mein constructor se set field `removed`. Capacity: `rows * 5 - removed`.
- `change(int x)` `berths` ya `removed` dobara likhta hai; plain coach par kuch nahi.
- `Yard`: `add(Coach c)`, `Coach get(int i)` (1 se), `void change(int i, int x)` aur `long gained()`, saare coaches par `capacity() - first` ka sum.
