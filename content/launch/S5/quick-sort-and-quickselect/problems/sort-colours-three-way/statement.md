The night before Makar Sankranti, Imran bhai hangs `n` kites on a long rope outside his shop in Ahmedabad. Each kite is red (`R`), white (`W`) or blue (`B`). He wants all red kites at the left end, then all white kites, then all blue kites at the right end.

His nephew Faiz sorts the rope in **one pass**, the way his computer teacher showed him. Faiz keeps three markers on positions of the rope `s` (numbered from 0): `lo = 0`, `mid = 0`, `hi = n - 1`, and a counter `swaps = 0`. Then he repeats these rules **while `mid <= hi`**:

```text
if s[mid] is R:  if lo != mid: swap s[lo] and s[mid] and do swaps += 1
                 then lo += 1 and mid += 1
if s[mid] is W:  mid += 1
if s[mid] is B:  if mid != hi: swap s[mid] and s[hi] and do swaps += 1
                 then hi -= 1                      (mid does not move)
```

A swap always moves two **different** positions. When the two positions are the same (`lo` equals `mid`, or `mid` equals `hi`), Faiz does not swap and does **not** count, but the markers still move. Two different kites of the same colour at different positions are still swapped and counted. With these exact rules the count is always the same for the same rope.

**Print the rope after the pass and the number of swaps Faiz makes.**

Write a function `flagSort(s)` (in Python and C: `flag_sort`) that sorts `s` in place with these rules and returns the number of swaps. In Python, `s` is a list of letters. In C, the function also takes `n`.
