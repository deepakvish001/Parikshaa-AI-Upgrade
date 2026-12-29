Kite ki position ka Jacobian, chhote setting badlav ka predicted move, aur prediction kitna chooki, nikaalo.

Settings: string lambai `L` (metres), zameen se upar angle `u`, aur compass angle `c` (north se east ki taraf), dono angles **degrees** me:

$$\text{east} = L \cos u \, \sin c, \quad \text{north} = L \cos u \, \cos c, \quad \text{height} = L \sin u$$

**Jacobian** `J` ki shape `(3, 3)` hai: rows east, north, height; columns `L`, `u`, `c`. Har entry exact slope hai, string ke **per metre** ya angle ke **per degree** me metres. Chhote badlav $\Delta$ ke liye:

$$\text{move} = J \, \Delta$$

**`kite_moves(settings, changes)` likho.** Dono shape `(n, 3)` ke float arrays hain: row `i` me kite `i` ke `L, u, c`, aur unke badlav.

**Teen float arrays return karo:**

- `J`, shape `(n, 3, 3)`, badlav se pehle ki settings par;
- `move`, shape `(n, 3)`, predicted move;
- `miss`, lambai `n`, `settings + changes` par predicted aur asli position ke beech seedhi doori.

Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
