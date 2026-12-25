Ek network me `n` satellites `n - 1` links se tree banate hain. Satellite `i` par dock karne se probe ki battery `a_i` units badalti hai: positive value charge karti hai, negative kharch.

`ops` operations order me milte hain:

- `1 x v`: ab se `a_x = v`.
- `2 u v c s`: ek naya probe, jiski battery capacity `c` hai aur usme `s` units hain, `u` se shuru hokar `v` tak ke ekmatra raaste par udta hai. Wo raaste ke har satellite par order me dock karta hai, **`u` aur `v` samet**. Har jagah `a_i` judta hai; `c` se upar ka charge waste hota hai; charge **0 se kam** ho jaaye to probe wahin mar jaata hai. Theek `0` charge chalta hai.

**Har type 2 operation ke liye `v` par dock karne ke baad ka charge print karo. Probe mar jaaye to uski jagah `-x` print karo, jahan `x` us satellite ka number hai jahan wo mara.**

Function `fly_probes(n, a, links, ops)` likho jo ye numbers order me lautaye.
