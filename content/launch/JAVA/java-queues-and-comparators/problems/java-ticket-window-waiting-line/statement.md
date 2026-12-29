Write the class `TicketLine`, one line where passengers join **at the back** and are served from **the front**.

- `void join(String name)`: add at the back.
- `String serve()`: remove the front passenger and return the name, or `"-"` if empty.
- `String front()`: the front name without removing it, or `"-"`.
- `String skip()`: send the front passenger (no money ready) to the back and return the name, or `"-"`.
- `int closeInto(TicketLine other)`: shut this window: all passengers walk to the back of `other`, **keeping their order**. Return how many moved.
- `String listing()`: names front to back with one space between them, or `"-"`.

The program has two windows, `1` and `2`. A closed window may get passengers again.
