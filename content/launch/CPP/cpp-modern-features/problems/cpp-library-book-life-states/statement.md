Write `enum class State`, `enum class Action` and `bool act(State& s, Action a)`, which moves a library book between states.

States, in this order: `Shelf`, `Lent`, `Reserved` (lent, and someone waits for it), `Waiting` (kept at the counter for that person), `Lost`. Actions, in this order: `Lend`, `Return`, `Reserve`, `Report` (reported lost), `Find`. All `n` books start on the `Shelf`.

| From | Action | To |
|---|---|---|
| `Shelf` | `Lend` | `Lent` |
| `Shelf` | `Reserve` | `Waiting` |
| `Lent` | `Return` | `Shelf` |
| `Lent` | `Reserve` | `Reserved` |
| `Reserved` | `Return` | `Waiting` |
| `Waiting` | `Lend` | `Lent` |
| any state except `Lost` | `Report` | `Lost` |
| `Lost` | `Find` | `Shelf` |

For an allowed move `act` changes `s` and returns `true`. Otherwise it leaves `s` as it is and returns `false`.

`main` is written. It refuses to compile with a plain `enum`.
