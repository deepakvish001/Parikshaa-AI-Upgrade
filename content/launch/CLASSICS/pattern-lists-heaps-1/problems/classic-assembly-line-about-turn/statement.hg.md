**Doubly linked list** ke links badal kar use reverse karo aur naya front return karo. Har node ek bachcha hai jiska number `1` se `n` tak hai. `prv[i]` theek aage wala hai aur `nxt[i]` theek peeche wala. `0` matlab koi nahi.

Reverse ke baad aakhri bachcha sabse aage hona chahiye.

**Bachchon ke links badal kar list ko reverse karo, aur naya front return karo.**

Function `reverseList(head, prv, nxt)` likho (Python aur C me: `reverse_list`). `head` abhi ka front hai. Uske baad program roll numbers do baar padhta hai: tumhare naye front se `nxt` par chalkar, aur purane front (jo ab aakhri hai) se `prv` par chalkar. Dono walk sahi honi chahiye.
