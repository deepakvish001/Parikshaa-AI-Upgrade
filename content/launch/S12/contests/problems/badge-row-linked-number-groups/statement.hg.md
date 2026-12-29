**`q` sawaalon ke jawab do: position `l` se `r` tak ke scouts ka score print karo.**

- `n` scouts ek line me hain. Scout `i` ke badge par number `badge[i]` hai. Kai scouts ka number same ho sakta hai.
- Range `l` se `r` ke alag-alag badge numbers lo.
- Bina gap ke ek ke baad ek aane wale numbers, jaise `4, 5, 6`, ek **link** banate hain. Link jitna lamba ho sake utna hota hai: yahan na `3` list me hai na `7`.
- **Score** har link ke values ki ginti ke square ka jod hai.

Misaal: list `2, 4, 5, 6, 9` ke links ki size 1, 3 aur 1 hai, to score `1 + 9 + 1 = 11` hai.

Function `linkScores(badge, queries)` likho (Python aur C me: `link_scores`) jo sawaalon ke kram me scores lautaye.
