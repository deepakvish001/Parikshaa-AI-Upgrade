Train coaches ki linked list hai, engine se peeche ki taraf:

`struct Coach { int number; int people; struct Coach *next; };`

Khaane ka counter **beech wale coach** mein khulta hai. Coaches odd hon to beech ka coach ek hi hai. Even hon to do beech wale coaches hain: jisme **zyada log** hon wo lo, aur dono barabar hon to engine ke paas wala.

**Do functions likho.**

- `int count_coaches(const struct Coach *head)` coaches ki ginti return karta hai.
- `const struct Coach *pantry_coach(const struct Coach *head)` list ke chune hue node ka pointer return karta hai, ya bina coach wali train ke liye `NULL`.

Inke aas paas ka program kai trains banata hai, dono functions call karta hai, aur aage se chalkar tumhare node ki jagah dhundta hai.
