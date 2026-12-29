`n` kites hang on a rope, each `R`, `W` or `B`. Sort them as all `R`, then `W`, then `B`, in **one pass** with three markers on string `s` (from 0): `lo = 0`, `mid = 0`, `hi = n - 1`, and `swaps = 0`. Repeat **while `mid <= hi`**:

```text
if s[mid] is R:  if lo != mid: swap s[lo] and s[mid] and do swaps += 1
                 then lo += 1 and mid += 1
if s[mid] is W:  mid += 1
if s[mid] is B:  if mid != hi: swap s[mid] and s[hi] and do swaps += 1
                 then hi -= 1                      (mid does not move)
```

A swap always moves two **different** positions. When the positions are the same (`lo` equals `mid`, or `mid` equals `hi`), do not swap or count, but the markers still move. Two kites of the same colour at different positions are still swapped and counted.

**Print the rope after the pass and the number of swaps.**

Write a function `flagSort(s)` (in Python and C: `flag_sort`) that sorts `s` in place by these rules and returns the number of swaps. In Python, `s` is a list of letters. In C it also takes `n`.
