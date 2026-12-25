Ek film unit teen tables rakhti hai. `Q` batata hai ki 3 scenes mein se har ek ko 4 props mein se har ek kitna chahiye. `P` batata hai ki 4 props ka daam 2 dukaanon par kya hai. `S` naamon ki call sheet hai jisme 2 rows aur 3 columns hain.

**Class template `Grid<T, R, C>` likho**, jo type `T` ki `R` rows aur `C` columns wali table hai:
- Nayi grid ke har cell mein `T{}` hota hai (numbers ke liye 0, `string` ke liye khaali string).
- `T& at(int r, int c)` aur `const T& at(int r, int c) const` row `r`, column `c` (0 se) ka cell dete hain.
- `Grid<T, C, R> flip() const` rows aur columns badal kar table lautata hai.
- `a * b`, jahan `a` ek `Grid<T, R, C>` aur `b` ek `Grid<T, C, K>` hai, ek `Grid<T, R, K>` lautata hai. Uska cell `(i, k)` sabhi `j` par `a.at(i, j) * b.at(j, k)` ka sum hai.

Galat shapes compile nahi honi chahiye. Class ke aas paas ka program commands padhta hai aur tables print karta hai.
