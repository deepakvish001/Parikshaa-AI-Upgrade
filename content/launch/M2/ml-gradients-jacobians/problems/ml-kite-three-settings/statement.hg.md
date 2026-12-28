Tani hui dor par patang ki jagah teen settings se tay hoti hai: dor ki lambai `L` metre mein, zameen se dor ka angle `u`, aur compass angle `c`, jo north se shuru hokar east ki taraf ghoomta hai. Dono angles **degrees** mein hain. Dor pakadne wale haath se dekho to patang yahan hai:

$$\text{east} = L \cos u \, \sin c, \quad \text{north} = L \cos u \, \cos c, \quad \text{height} = L \sin u$$

Position ka **Jacobian** `J` shape `(3, 3)` ki table hai: rows east, north, height hain; columns `L`, `u`, `c`. Har entry us row ki value ka exact slope hai jab sirf us column ki setting chale, metre **per metre** dor ya metre **per degree** angle mein.

Agar settings chhote $\Delta$ se badlein, to Jacobian move ka andaaza deta hai:

$$\text{move} = J \, \Delta$$

**`kite_moves(settings, changes)` likho.** Dono shape `(n, 3)` ke float arrays hain: row `i` mein patang `i` ke `L, u, c` hain, aur teeno ka badlaav. Teen float arrays return karo:

- `J`, shape `(n, 3, 3)`, badlaav se pehle ki settings par,
- `move`, shape `(n, 3)`, har patang ka andaaze wala move,
- `miss`, length `n`, andaaze wali nayi position aur `settings + changes` par asli nayi position ke beech ki seedhi doori.

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
