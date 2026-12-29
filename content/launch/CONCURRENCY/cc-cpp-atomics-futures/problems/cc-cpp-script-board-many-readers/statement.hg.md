Ek board par numbers hain. **Readers ek saath dekh sakte hain, par badlav ke liye board akela chahiye.**

**Class `CallBoard` likho**:

- `explicit CallBoard(vector<long long> start)` numbers rakhta hai.
- `template <class F> void look(F f) const` `f(cells)` ek baar call karta hai, `cells` `const vector<long long>&` hai. Kai `look` calls ek saath `f` chala sakein. Us waqt koi change na chale.
- `template <class F> void change(F f)` `f(cells)` ko `vector<long long>&` ke saath ek baar call karta hai. Jab tak wo chale, koi doosra `change` aur koi `look` nahi chalta.

`std::shared_mutex` use karo. Threads bahar ka program banata hai.
