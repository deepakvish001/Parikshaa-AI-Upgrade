Ek library `n` books track karti hai. Book paanch states mein se ek mein hoti hai: `Shelf`, `Lent`, `Reserved` (udhaar hai aur koi intezaar mein hai), `Waiting` (us insaan ke liye counter par rakhi) aur `Lost`. Saari books `Shelf` se shuru hoti hain.

Actions hain `Lend`, `Return`, `Reserve`, `Report` (kho gayi report) aur `Find`. Sirf ye moves allowed hain:

| Kahan se | Action | Kahan |
|---|---|---|
| `Shelf` | `Lend` | `Lent` |
| `Shelf` | `Reserve` | `Waiting` |
| `Lent` | `Return` | `Shelf` |
| `Lent` | `Reserve` | `Reserved` |
| `Reserved` | `Return` | `Waiting` |
| `Waiting` | `Lend` | `Lent` |
| `Lost` chhod kar koi bhi state | `Report` | `Lost` |
| `Lost` | `Find` | `Shelf` |

**`enum class State` aur `enum class Action` likho**, theek yahi naam isi order mein, aur **`bool act(State& s, Action a)`**. Allowed move par wo `s` badalta hai aur `true` deta hai. Warna `s` ko waisa hi chhodta hai aur `false` deta hai.

`main` likha hua hai. Wo saade `enum` ke saath compile hone se mana karta hai.
