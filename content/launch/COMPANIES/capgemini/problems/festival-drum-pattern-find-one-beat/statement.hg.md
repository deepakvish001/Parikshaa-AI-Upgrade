Ek dhol group apni taal levels me banata hai. Har beat ek number hai, yaani kaunsa dhol bajta hai.

- Level `1` ka pattern sirf ek beat `1` hai.
- Level `k > 1` ka pattern hai: level `k - 1` ka pattern **ulta bajaya hua**, phir dhol `k` par ek beat, phir level `k - 1` ka pattern seedha, **par uski pehli beat ke bina**.

To patterns hain `1`, phir `1 2`, phir `2 1 3 2`, phir `2 3 1 2 4 1 3 2`. Level `k` ke pattern me `2^(k-1)` beats hain.

**`t` sawaalon `k`, `m` me se har ek ke liye level `k` ke pattern ki `m`-th beat (1 se ginti) ka dhol batao.**

Function `beat(k, m)` likho jo wo dhol number lautaye.
