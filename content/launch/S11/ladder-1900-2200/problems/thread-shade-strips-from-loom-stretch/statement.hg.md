`n` looms ek line me hain, aur loom `i` ke kapde ke dhaage ke rang number `a[i]` ke bits me likhe hain: bit `b` on hai jab rang `b` use hua ho. `q` sawaalon `(l, r)` me se har ek ke liye **gino ki looms `l` se `r` ke poori tarah andar wali strips se kitne alag shades kat sakte hain.**

- **Sample strip** aas-paas khade ek ya zyada looms ke aar-paar kaati jaati hai.
- Strip ka **shade** uske kisi bhi loom par milne wale saare rangon ka set hai, yaani un `a[i]` ka bitwise OR.
- Jo shade kai strips dein wo ek hi baar ginna hai.

Function `shadeCounts(n, a, queries)` likho (Python aur C me: `shade_counts`) jo sawaalon ke kram me counts lautaye.
