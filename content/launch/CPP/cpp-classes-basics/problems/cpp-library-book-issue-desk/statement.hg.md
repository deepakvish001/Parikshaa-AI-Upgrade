College mein do libraries hain, har ek ka apna issue desk. Dono same stock se shuru karte hain, par **har desk apne records alag rakhta hai**. `b` kitabein hain (1 se numbered), har ek ki kuch copies, aur `m` members hain (1 se numbered). Member ke paas zyada se zyada `3` kitabein ho sakti hain, aur ek hi kitab ki do copies kabhi nahi.

**Class `Desk` likho** (chaho to kitab aur member ke liye apni classes banao):

- `Desk(const vector<int>& copies, int members)`: `copies[i]` kitab `i + 1` ki copies hain.
- `int issue(int member, int book)`: `0` return karke ek copy deta hai, ya pehli laagu wajah se refuse karta hai: `1` member ke paas ye kitab pehle se hai, `2` member ke paas `3` kitabein hain, `3` koi copy nahi bachi.
- `bool giveBack(int member, int book)`: copy wapas leta hai; `false` agar ye member ke paas nahi hai.
- `int available(int book) const` aur `int held(int member) const`.

Refuse hui request kuch nahi badalti. Class ke aas paas ka program likha hua hai.
