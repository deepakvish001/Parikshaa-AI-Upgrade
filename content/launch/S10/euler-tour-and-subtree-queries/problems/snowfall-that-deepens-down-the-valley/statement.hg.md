Tree par barf ka hisaab rakho, jahan har snowfall neeche ki taraf gehri hoti hai.

- `n` villages ka tree hai, village `1` upar; har doosre village `v` se road `parent[v]` tak.
- `u` `v` ke **neeche** hai agar `u` se upar jaate hue `v` aata ho; `v` bhi. `steps(v, u)` unke beech ki roads ki ginti hai.
- Shuru me barf nahi, aur barf kabhi pighalti nahi.

`q` events hain:

- `1 v x k`: **`v` ke neeche wale har village `u` par `x + k · steps(v, u)` cm nayi barf.**
- `2 v`: **`v` ke neeche (`v` samet) saare villages ki barf ki total depth** cm me batao.

**Har type 2 event ka jawab do.**

Function `snowTotals(n, parent, events)` likho (Python aur C me: `snow_totals`) jo har type 2 event ka ek total lautaye.
