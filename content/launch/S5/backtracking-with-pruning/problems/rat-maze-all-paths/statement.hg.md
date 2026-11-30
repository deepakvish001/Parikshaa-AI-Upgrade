School science fair ke liye Riya ki class Golu ke liye cardboard ka maze banati hai, Golu class ka hamster hai. Maze ek `n × n` grid hai. `1` waala cell khula hai aur `0` waala cell deewar hai. Golu upar-left cell `(0, 0)` se shuru karta hai, aur uska khaana neeche-right cell `(n - 1, n - 1)` me hai.

Ek move me Golu bagal ke khule cell me jaata hai: neeche (`D`), left (`L`), right (`R`) ya upar (`U`). Ek raaste me wo kabhi ek cell par do baar nahi jaata. **Raasta** uske moves ki string ki tarah likha jaata hai, jaise `DRDR`.

**Start se khaane tak ka har raasta print karo, har line par ek, dictionary order me, aur phir raaston ki ginti.** Dictionary order strings ko letter by letter milata hai, `D < L < R < U` ke saath. Raasta khaane tak pahunchte hi ruk jaata hai. Agar start ya khaana deewar hai, ya koi raasta nahi, to sirf `0` print karo.

Ek recursive function `findPaths(r, c, path, out)` likho (Python aur C me: `find_paths`):

- Golu `(r, c)` par khada hai, `path` me ab tak ke moves hain, aur raaste ka har cell visited mark hai;
- ye `(r, c)` se khaane tak aage jaane ka har tareeka `out` me jodta hai, dictionary order me.

Moves ko `D`, `L`, `R`, `U` order me try karo aur raaste pehle se sorted niklenge.

Tests ke har maze me zyada se zyada `20000` raaste hain, aur poora output `900 KB` se kam hai. Ek raaste me zyada se zyada `48` moves hain, to recursion zyada se zyada `49` calls gehri hai.
