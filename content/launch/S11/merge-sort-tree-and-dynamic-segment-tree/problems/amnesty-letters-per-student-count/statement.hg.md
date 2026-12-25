Ek university library me `n` students hain, roll number `1` se `n`. Student `i` par `fines[i]` rupaye fine hai.

Events ek ek karke hote hain:

- `1 l r c`: roll number `l` se `r` ke liye **amnesty**. In me se jis student par `c` se **zyada** fine hai, ab uska fine theek `c` hai. Jiska fine sach me kam hua use ek letter milta hai. Jin par `c` ya kam hai unhe kuch nahi.
- `2 i f`: student `i` ka naya total: student `i` ka fine `f` ho jaata hai, jo pehle se zyada ya kam ho sakta hai. Iske liye koi letter nahi jaata.
- `3 l r`: auditor poochta hai ki roll number `l` se `r` wale students ko **ab tak** saari pichhli amnesties me kitne letters bheje gaye.

**Har type `3` event ka jawab do.** Bheje ja chuke letters gine hue rehte hain, chahe student ko baad me naya total mile.

Function `letterCounts(fines, events)` likho (Python aur C me: `letter_counts`) jo jawab order me lautaye.
