`n` satellites `n - 1` links se tree banate hain. Satellite `i` par dock karne se probe ki battery `a_i` units badalti hai (positive charge, negative kharch).

`ops` operations kram se aate hain:

- `1 x v`: ab se `a_x = v`.
- `2 u v c s`: capacity `c` aur `s` units wala naya probe `u` se `v` tak ekmatra raaste par udta hai. Wo raaste ke har satellite par kram me dock karta hai, **`u` aur `v` samet**. Har jagah `a_i` judta hai; `c` se upar ka charge waste hota hai; charge **0 se kam** ho jaaye to probe wahin mar jaata hai. Theek `0` charge chalta hai.

**Har type 2 operation ke liye `v` par dock karne ke baad ka charge print karo. Probe mar jaaye to uski jagah `-x` print karo, jahan `x` wo satellite hai jahan wo mara.**

Function `fly_probes(n, a, links, ops)` likho jo ye numbers kram me lautaye.
