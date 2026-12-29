Tumhe roll-number order me `n` scores `a[0]`, `a[1]`, ..., `a[n-1]` diye hain: student 1, phir aage student `n` tak. Score zero se neeche bhi ho sakta hai. **Har student ke liye print karo ki uske baad kitne students ka score strictly kam hai**: har `i` ke liye kitne `j > i` me `a[j] < a[i]`. Baad wala barabar score nahi ginta.

`5 · 10^4` students ho sakte hain, isliye har student ke baad sabko scan karna bahut slow hai.

Recursive function `countSmaller(a, idx, tmp, cnt, lo, hi)` likho (Python aur C me: `count_smaller`) jo student numbers ke array `idx` par merge sort chalaye, unke scores `a[idx[k]]` compare karke. Scores kabhi nahi hilte, isliye `cnt[s]` hamesha student `s` ka hai. Merge karte waqt right half ke jo chhote scores kisi student se pehle jaate hain, unhe uski ginti me jodo.
