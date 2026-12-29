Class `Board` likho, jo announce hui train har registered rider ko **join ke order mein** bataye. Even number wala rider rahta hai; odd number wala message sunte hi turant board chhod deta hai, jab board abhi announce hi kar raha ho.

- `boolean join(Watcher w)`: `w` ko ant mein register karo. Pehle se ho to kuch mat badlo, `false`.
- `boolean leave(Watcher w)`: `w` hatao; board par na ho to `false`.
- `void announce(int train)`: announcement shuru hote waqt board par jo watchers hain, har ek ke liye `w.hear(this, train)` ek baar.
- `int size()`: watchers ki ginti.

Riders aur program likhe hue hain.
