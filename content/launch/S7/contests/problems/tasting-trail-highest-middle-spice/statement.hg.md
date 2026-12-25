College food fest me `n` counters hain. Counter `i` par `s[i]` spice level wali dish milti hai. `m` **one-way** lanes hain. Lane counter `u` se counter `v` tak jaati hai, aur hamesha `u < v`.

Tum counter `1` se shuru karte ho, lanes par chalte ho, aur counter `n` par rukte ho. Trail ke **har** counter ki dish chakhte ho, pehle aur aakhri ki bhi.

Trail ka **beech wala spice** aise nikalta hai: uske spice levels ko badhte order me likho. Agar wo `k` hain, to position `(k + 1) / 2` wala lo, neeche round karke (positions 1 se shuru). To `2 9` ka beech wala spice `2` hai.

**Counter `1` se counter `n` tak ke saare trails me sabse bada beech wala spice batao.** Agar koi trail hi nahi hai, to jawab `-1` hai.

Function `bestMiddle(n, s, lanes)` likho (Python aur C me: `best_middle`) jo ise lautaye.
