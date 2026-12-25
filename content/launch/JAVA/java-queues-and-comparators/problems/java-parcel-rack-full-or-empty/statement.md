A post office keeps parcels on two racks, `1` and `2`. A rack holds at most `cap` parcels, and the oldest parcel leaves first. Java queues have two ways to say "I cannot do that": **return a special value** or **throw an exception**. The rack must offer both.

**Write the class `Rack`** with the constructor `Rack(int cap)` and these methods:

| method | normal work | when it cannot |
|---|---|---|
| `boolean add(String p)` | puts `p` at the back, returns `true` | full: throws `IllegalStateException` |
| `boolean offer(String p)` | puts `p` at the back, returns `true` | full: returns `false` |
| `String remove()` | removes and returns the oldest | empty: throws `NoSuchElementException` |
| `String poll()` | removes and returns the oldest | empty: returns `null` |
| `String element()` | returns the oldest, keeps it | empty: throws `NoSuchElementException` |
| `String peek()` | returns the oldest, keeps it | empty: returns `null` |
| `int size()` | number of parcels | |

The program around the class is written for you. It prints what each call returns, or the name of the exception it throws.
