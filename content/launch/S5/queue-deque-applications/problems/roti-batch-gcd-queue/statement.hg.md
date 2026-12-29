Roti ke batch queue me hain, sabse purana pehle serve hota hai. `q` commands process karo:

- `+ x`: `x` ka batch peechhe judta hai;
- `-`: sabse purana batch nikalta hai. Uska size print karo, ya `EMPTY`;
- `?`: line ke saare batch sizes ka gcd print karo, ya khaali ho to `0`.

**Har `-` aur `?` ka jawab print karo.**

Har `?` par poori line chalna bahut slow hai. **Do stacks se bani queue** banao jo gcd bhi rakhein, teen functions ke saath: `pushBatch(x)` peechhe jodta hai; `popBatch()` sabse purana batch nikaal kar uska size, ya `-1`, deta hai; `lineGcd()` line ka gcd, ya `0`. Python aur C me naam `push_batch`, `pop_batch` aur `line_gcd` hain.
