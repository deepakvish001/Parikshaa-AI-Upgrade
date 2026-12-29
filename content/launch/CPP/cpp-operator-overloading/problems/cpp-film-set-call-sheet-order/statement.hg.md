`Shot` ke liye `operator<` aur class `CallSheet` likho, jo planned shots order mein rakhe. `Shot` mein date (`day`, `month`, `year`), `crew` size aur `title` hai.

Order: **pehle wali date** pehle; same date ho to **badi crew** pehle; dono barabar hon to alphabet mein chhota title pehle. Do shots same tabhi hain jab date, crew aur title teeno barabar hon.

`CallSheet`:
- `bool add(const Shot& s)`: `s` sheet par daalo; pehle se ho to `false`.
- `bool cancel(const Shot& s)`: `s` hatao; na ho to `false`.
- `int size() const`: shots ki ginti.
- `const Shot* first() const`: order mein pehla shot, ya khaali ho to `nullptr`.
- `vector<Shot> all() const`: saare shots order mein.
