School ke bachche morning assembly me ek line me khade hain. Ye line ek **doubly linked list** hai. Har bachcha ek node hai jiska number `1` se `n` tak hai, aur wo do bachchon ko yaad rakhta hai: `prv[i]`, jo theek aage hai, aur `nxt[i]`, jo theek peeche hai. `0` matlab koi nahi.

Sports teacher bolte hain "peeche mud". Ab aakhri bachcha sabse aage hona chahiye.

**Bachchon ke links badal kar list ko reverse karo, aur naya front return karo.**

Function `reverseList(head, prv, nxt)` likho (Python aur C me: `reverse_list`). `head` abhi ka front hai. Uske baad program roll numbers do baar padhta hai: tumhare naye front se `nxt` par chalkar, aur purane front (jo ab aakhri hai) se `prv` par chalkar. Dono walk sahi honi chahiye.
