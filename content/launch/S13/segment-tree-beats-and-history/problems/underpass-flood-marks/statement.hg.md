**Har sawaal ke liye underpasses `l` se `r` me ab tak paint hue naye flood marks gino.** `n` underpasses me shuru me paani level `0` par hai. Underpass `i` ka flood mark usse `d_i` cm upar hai, `0` se `9` ka ek digit.

`q` events:

- `1 l r v`: `l` se `r` ka paani `v` cm badalta hai (negative ho to utarta hai, `0` se neeche bhi).
- `2 l r`: sawaal.

Har type 1 ke baad jahan paani mark se **strictly upar** ho, wahan paani ke level par naya mark: ek event me ek underpass me zyada se zyada ek. Sirf purane mark tak pahunchne par kuch nahi. Shuru ke marks nahi gine jaate.

`floodMarks(gaps, events)` likho (Python aur C me: `flood_marks`) jo order me jawab lautaye.
