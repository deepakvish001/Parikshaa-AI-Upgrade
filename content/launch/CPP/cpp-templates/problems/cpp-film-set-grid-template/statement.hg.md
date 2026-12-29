Class template `Grid<T, R, C>` likho: type `T` ka `R` rows aur `C` columns wala table.

- Naye grid ke har cell mein `T{}` (numbers ke liye 0, `string` ke liye khaali string).
- `T& at(int r, int c)` aur `const T& at(int r, int c) const`: row `r`, column `c` ka cell (0 se).
- `Grid<T, C, R> flip() const`: rows aur columns badla hua table.
- `a * b`, jahan `a` `Grid<T, R, C>` aur `b` `Grid<T, C, K>`, `Grid<T, R, K>` deta hai. Cell `(i, k)` saare `j` par `a.at(i, j) * b.at(j, k)` ka sum hai.

Galat shapes compile nahi honi chahiye.

Program `Q` (3 scenes mein se har ek ko 4 props mein se har ek kitna chahiye), `P` (2 dukaanon mein 4 props ke price) aur `S` (names, 2 rows, 3 columns) rakhta hai, commands padhta hai aur tables print karta hai.
