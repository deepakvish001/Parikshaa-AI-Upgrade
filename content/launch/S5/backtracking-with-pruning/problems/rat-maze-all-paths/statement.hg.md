Maze ke top-left se bottom-right cell tak ke saare paths, phir unki ginti print karo.

Maze `n × n` grid hai; `1` khula aur `0` deewar. `(0, 0)` se shuru, `(n - 1, n - 1)` par khatam. Har move padosi khule cell par: down (`D`), left (`L`), right (`R`) ya up (`U`). Ek path me koi cell do baar nahi. **Path** moves ki string hai, jaise `DRDR`, aur end cell par pahunchte hi ruk jaata hai.

**Har path, har line me ek, dictionary order (`D < L < R < U`) me, phir paths ki ginti print karo.** Start ya end deewar ho, ya koi path na ho, to sirf `0` print karo.

Recursive `findPaths(r, c, path, out)` likho (Python aur C me: `find_paths`):

- tum `(r, c)` par ho, `path` me ab tak ke moves hain, aur uske cells visited mark hain;
- wo end tak jaane ka har tareeka `out` me dictionary order me jodta hai.

`D`, `L`, `R`, `U` order me try karne se output sorted aata hai. Har maze me zyada se zyada `20000` paths, output `900 KB` se kam, path me zyada se zyada `48` moves, aur recursion zyada se zyada `49` gehri.
