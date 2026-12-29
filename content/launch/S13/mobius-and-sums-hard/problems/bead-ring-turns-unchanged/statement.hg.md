**`1` se `n` tak har length `m` aur us length ke har pattern ke quiet turns jodo, modulo `1000000007`.**

Length `m` ki ring me jagah `0` se `m - 1` tak, har ek me `k` colours me se ek bead. **Pattern** har jagah ko colour deta hai, to `k^m` patterns.

`t` jagah ka **turn**, `0 ≤ t < m`, jagah `i` ki bead ko `(i + t) mod m` par le jaata hai. Pattern ke liye wo **quiet** hai agar har jagah wahi colour dikhe jo pehle tha. `0` ka turn hamesha quiet hai.

`quietTurns(n, k)` likho (Python aur C me: `quiet_turns`) jo ye sum lautaye.
