Ek film unit planned shots ki call sheet rakhti hai. Har `Shot` mein date (`day`, `month`, `year`), `crew` ka size aur `title` hai.

Sheet ka order ye hai: **pehle wali date** pehle aati hai; same date par **bada crew** pehle; dono barabar hon to alphabet mein chhota title pehle. Do shots tabhi ek hi shot hain jab date, crew aur title teeno barabar hon.

**`Shot` ke liye `operator<` aur class `CallSheet` likho:**
- `bool add(const Shot& s)`: `s` ko sheet par rakhta hai; pehle se ho to `false`.
- `bool cancel(const Shot& s)`: `s` ko hataata hai; na ho to `false`.
- `int size() const`: shots ki ginti.
- `const Shot* first() const`: order mein pehla shot, ya sheet khaali ho to `nullptr`.
- `vector<Shot> all() const`: saare shots order mein.
