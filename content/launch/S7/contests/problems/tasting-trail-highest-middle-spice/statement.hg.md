Counter `1` se counter `n` tak ke saare trails me sabse bada beech wala spice batao.

- `n` counters hain. Counter `i` ka spice level `s[i]` hai.
- `m` **one-way** lanes counter `u` se counter `v` tak, hamesha `u < v`.
- Trail ka **har** counter chakhte ho, pehla aur aakhri bhi.
- **Beech wala spice**: trail ke levels badhte order me likho. `k` hon to position `(k + 1) / 2` wala lo, neeche round (positions 1 se). To `2 9` ka `2` hai.

**Sabse bada beech wala spice lautao. Koi trail na ho to `-1`.**

Function `bestMiddle(n, s, lanes)` likho (Python aur C me: `best_middle`) jo ise lautaye.
