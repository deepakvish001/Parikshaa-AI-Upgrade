Film unit crew member ko din ke hisaab se paisa deti hai. Stunt artist ko har stunt ka risk fee bhi milta hai. Accounts office do sheet rakhta hai, aur unmein se ek sabko saadhe crew member ki tarah copy karti hai.

**Class `Crew`, uske upar class `Stunt`, aur do functions likho.**

- `Crew(rate)`: virtual function `int pay(int days) const` `rate * days` deta hai.
- `Stunt(rate, stunts, fee)`: iska `pay` `rate * days + stunts * fee` deta hai.
- `int payOnCopy(Crew c, int days)` argument **by value** leta hai aur `c.pay(days)` return karta hai.
- `int payOnOriginal(const Crew& c, int days)` reference se leta hai aur `c.pay(days)` return karta hai.

Inke aas paas ka program ek `vector<Crew>` (paper sheet) aur ek `vector<unique_ptr<Crew>>` (asli list) rakhta hai, aur har sawaal ke liye dono nateeje print karta hai.
