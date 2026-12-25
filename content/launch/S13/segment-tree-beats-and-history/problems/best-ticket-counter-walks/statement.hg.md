Lucknow me ek nayi metro line ke saath seedhi road par `n` ghar hain, numbers `1` se `n`. Padosi 1 minute ke paidal raste par rehte hain, to ghar `i` se ghar `p` tak `|i - p|` minutes lagte hain.

Har ghar se ek insaan roz metro ticket kharidta hai. Ghar `p` ke ticket counter par `x` minutes ka waiting time hai. Ghar `i` se use lene ka cost `|i - p| + x` minutes hai. Har koi hamesha sabse kam cost wala counter leta hai.

`q` din hain, aur har din theek ek event hota hai:

- `1 p x`: subah ghar `p` par `x` waiting time wala naya counter khulta hai. Log isi din se use le sakte hain, aur wo kabhi band nahi hota. Ek ghar par kai counters khul sakte hain.
- `2 l r`: shaam ko city ghar `l` se `r` ke baare me sawaal poochti hai.

Din 1 par hamesha type 1 ka event hota hai. Log har din ticket kharidte hain, sawaal wale din bhi.

**Din `t` ke sawaal ke liye ghar `l` se `r` ke saare logon ka saare din `1, 2, ..., t` milakar kul cost minutes me batao.**

Function `walkingTotal(n, events)` likho (Python aur C me: `walking_total`) jo jawab sawaalon ke order me lautaye.
