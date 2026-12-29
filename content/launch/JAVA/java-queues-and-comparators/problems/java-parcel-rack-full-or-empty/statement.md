Write the class `Rack` with `Rack(int cap)`: a queue of at most `cap` parcels, oldest leaving first, offering both styles of saying "I cannot".

| method | normal work | when it cannot |
|---|---|---|
| `boolean add(String p)` | puts `p` at the back, returns `true` | full: throws `IllegalStateException` |
| `boolean offer(String p)` | puts `p` at the back, returns `true` | full: returns `false` |
| `String remove()` | removes and returns the oldest | empty: throws `NoSuchElementException` |
| `String poll()` | removes and returns the oldest | empty: returns `null` |
| `String element()` | returns the oldest, keeps it | empty: throws `NoSuchElementException` |
| `String peek()` | returns the oldest, keeps it | empty: returns `null` |
| `int size()` | number of parcels | |

The program uses two racks, `1` and `2`, and prints what each call returns or the exception's name.
