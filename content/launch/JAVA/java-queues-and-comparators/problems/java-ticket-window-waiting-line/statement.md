A small railway station has two ticket windows, `1` and `2`. Each window has its own line of passengers. A new passenger joins **at the back**, and the window serves **the front**.

**Write the class `TicketLine`** for one line, with these methods:

- `void join(String name)` adds a passenger at the back.
- `String serve()` removes the front passenger and returns the name, or `"-"` if the line is empty.
- `String front()` returns the name at the front without removing it, or `"-"`.
- `String skip()` sends the front passenger (who has no money ready) to the back and returns the name, or `"-"`.
- `int closeInto(TicketLine other)` shuts this window: all its passengers walk to the back of `other`, **keeping their order**. It returns how many moved.
- `String listing()` returns the names from front to back with one space between them, or `"-"`.

The program around the class is written for you. A closed window may get new passengers again later.
