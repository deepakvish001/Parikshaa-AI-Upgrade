Recursion se bane level `k` pattern ka `m`-va number dhoondo.

- Level `1` ka pattern sirf ek beat `1` hai.
- Level `k > 1` ka pattern: level `k - 1` ka pattern **ulta**, phir ek beat `k`, phir level `k - 1` ka pattern seedha, **par uski pehli beat ke bina**.

To patterns hain `1`, phir `1 2`, phir `2 1 3 2`, phir `2 3 1 2 4 1 3 2`. Level `k` ke pattern me `2^(k-1)` beats hain.

**`t` sawaalon `k`, `m` me se har ek ke liye level `k` ke pattern ki `m`-th beat (1 se ginti) ka number batao.**

Function `beat(k, m)` likho jo wo number lautaye.
