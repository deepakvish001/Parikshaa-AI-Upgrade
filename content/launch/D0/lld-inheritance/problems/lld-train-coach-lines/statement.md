**Write three classes in a chain: `Coach`, its child `SleeperCoach`, and that one's child `AcCoach`.** Each level knows one value of its own, adds one line to the description, and looks after changes of its own value.

- `Coach(name, seats)` has the key `seats`, allowed from `1` to `100`.
- `SleeperCoach(name, seats, berths)` adds the key `berths`, allowed from `1` up to the seats of now.
- `AcCoach(name, seats, berths, degrees)` adds the key `degrees`, allowed from `16` to `30`.

The values given to a constructor are always allowed; do not check them. All three have these methods:

- `describe()` returns a list of texts `key:value`, one for each level, the top level first: `seats:72`, then `berths:60`, then `degrees:22`. The caller may change the list it gets; the coach must not change.
- `card()` returns one text with single spaces: the name, how many lines there are, and then the lines: `b1 2 seats:72 berths:60`.
- `change(key, value)` sets a new value and returns `true`. It returns `false` and changes nothing when the value is not allowed or when this coach has no such key.

**One rule crosses the levels:** on a coach with berths, `seats` may not go below the berths of now.

The program has its own fourth level, `RoyalCoach`, a child of your `AcCoach`. It adds the key `lamps` and passes everything else to your classes. `card` must be right for it too.

You may add methods of your own.
