`enum class State`, `enum class Action` aur `bool act(State& s, Action a)` likho, jo library book ko states ke beech le jaata hai.

States, isi order mein: `Shelf`, `Lent`, `Reserved` (issue hui, koi wait kar raha hai), `Waiting` (us person ke liye counter par), `Lost`. Actions, isi order mein: `Lend`, `Return`, `Reserve`, `Report` (lost report), `Find`. Saari `n` books `Shelf` par shuru hoti hain.

| From | Action | To |
|---|---|---|
| `Shelf` | `Lend` | `Lent` |
| `Shelf` | `Reserve` | `Waiting` |
| `Lent` | `Return` | `Shelf` |
| `Lent` | `Reserve` | `Reserved` |
| `Reserved` | `Return` | `Waiting` |
| `Waiting` | `Lend` | `Lent` |
| `Lost` chhod kar koi bhi | `Report` | `Lost` |
| `Lost` | `Find` | `Shelf` |

Allowed move par `act` `s` badal kar `true` deta hai. Warna `s` waisa hi rakh kar `false`.

`main` likha hua hai. Wo plain `enum` ke saath compile nahi hota.
