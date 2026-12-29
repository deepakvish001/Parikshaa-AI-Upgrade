Train me `n` coaches hain, engine se peechhe ki taraf rake numbers `c[0]`, `c[1]`, ..., `c[n-1]`. Coaches ka pair **kram se bahar** hai jab `i < j` aur `c[i] > c[j]`. Barabar numbers kram se bahar **nahi**. **Kitne pairs kram se bahar hain, print karo** (**inversion count**).

`7 · 10^4` coaches wali train me lagbhag `2.4 · 10^9` aise pairs ho sakte hain, jo `2^31 - 1 = 2147483647` se zyada hai: 64-bit integer use karo (C++ aur C me `long long`, Java me `long`). Har pair check karna bahut slow hai.

Recursive function `countInversions(a, tmp, lo, hi)` likho (Python aur C me: `count_inversions`) jo `a[lo..hi]` ko merge sort se sort kare aur uske andar ke kram se bahar pairs lautaaye; dono halves ke beech wale pairs merge karte waqt gino. Buffer `tmp` ek hi baar banao, size `n` ka.
