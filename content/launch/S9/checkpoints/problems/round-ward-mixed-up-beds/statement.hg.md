**Har patient ko sahi bed par pahunchane ke liye porter ke kam se kam kitne chakkar chahiye, batao.**

`n` beds `1` se `n` tak circle me hain, yaani bed `n` bed `1` ke bagal me hai. Patient `x` ki jagah bed `x` hai, par bed `i` par abhi patient `p[i]` hai.

Do patients do tareeke se jagah badal sakte hain:

- **Skip swap:** unke beds ke beech theek ek bed hai, circle me kisi bhi taraf se. Ye free hai.
- **Side swap:** unke beds bagal bagal hain. Isme porter ka ek chakkar lagta hai.

Skip swaps kitne bhi, kisi bhi order me kar sakte ho.

Function `fewestPorterTrips(n, p)` likho (Python aur C me: `fewest_porter_trips`) jo ye number lautaye.
