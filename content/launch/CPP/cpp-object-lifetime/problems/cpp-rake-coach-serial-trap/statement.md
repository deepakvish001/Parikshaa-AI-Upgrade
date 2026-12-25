A railway yard paints a new serial number on every coach object, also on a copy. **Write the class `Coach`.**

- `Coach c(seats)` takes the next serial (1, 2, 3, …) and prints `+#serial seats`.
- A copy takes a new serial too, keeps the seats of its source and prints `*#new<#old`.
- When a coach dies it prints `-#serial`. A serial is never used again.
- `c.add(k)` adds `k` seats and lets the calls be chained: `c.add(2).add(3)` changes `c` itself.
- `c.show()` prints `#serial=seats`.
- The static functions `Coach::made()` and `Coach::alive()` give the serials used so far and the coaches alive now.

Each print is on its own line, for example `+#1 72`, `*#2<#1`, `#2=80`, `-#2`.

The program around the class is written for you. It keeps coaches in a yard, makes temporaries, copies them and passes them by value.
