**Write a class `Booths` that sends each car at a toll plaza to the next open booth, turn by turn, while booths open and close.**

The open booths stand in a **row**, and the **turn** always stands at one booth of the row. The program makes one `Booths()`, with an empty row, and calls three methods.

- `open(name)`: the booth goes to the **end of the row**. The turn does not move. If the row was empty, the turn stands at this booth.
- `close(name)`: the booth leaves the row. If the turn stood at it, the turn goes to the booth after it, or to the first booth of the row if it was the last. If the turn stood at another booth, it stays at that booth.
- `send()`: a car comes. Return the name of the booth where the turn stands. Then the turn moves at once to the next booth of the row; after the last booth comes the first.

When no booth is open, `send()` returns `None` and nothing changes.

Opening a booth that is already open changes nothing, and so does closing a booth that is not open. A booth that closed may open again: it is then a new booth at the end of the row.

**In Java, C++ and JavaScript.**

- Java and JavaScript: `send` returns `null` when no booth is open.
- C++: `send` returns an `optional<string>`, `nullopt` when no booth is open.
