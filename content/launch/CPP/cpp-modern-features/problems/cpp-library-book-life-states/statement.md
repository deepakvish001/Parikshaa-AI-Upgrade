A library tracks `n` books. A book is in one of five states: `Shelf`, `Lent`, `Reserved` (lent, and someone waits for it), `Waiting` (kept at the counter for that person) and `Lost`. All books start on the `Shelf`.

The actions are `Lend`, `Return`, `Reserve`, `Report` (reported lost) and `Find`. Only these moves are allowed:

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

**Write `enum class State` and `enum class Action`** with exactly these names in this order, and **`bool act(State& s, Action a)`**. For an allowed move it changes `s` and returns `true`. Otherwise it leaves `s` as it is and returns `false`.

`main` is written for you. It refuses to compile with a plain `enum`.
