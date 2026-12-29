**Rebuild `CounterPanel` from three parts that are handed to it, and keep its calls the same.**

In a bank, people take a token and wait until a counter calls them. The starter's panel does all three jobs itself: the line, the board of calls and the counts. Now branches want other lines and other boards.

Three interfaces are given:

- `Line`: `join(token, kind)`, and `next()`, which removes and returns the next token, or `0` when nobody waits.
- `Board`: `show(counter, token)` and `text()`.
- `Tally`: `add(counter)` and `count(counter)`.

Write a class for each, and the panel:

- `ArrivalLine()`: first come, first called. The kind does not matter.
- `LastCallsBoard(size)`: `text()` gives the newest calls as `counter:token`, newest first, joined by spaces, at most `size` of them, `-` when there are none. **Each counter stands there once**: its new call removes its old one.
- `CounterTally()`: how many tokens each counter called, `0` for one that called none.
- `CounterPanel(line, board, tally)`:
  - `take(kind)` gives out tokens 1, 2, 3, …, puts the token into the line and returns it.
  - `call(counter)` returns the next token of the line and tells the board, then the tally. When nobody waits it returns `0`, and board and tally hear nothing.
  - `board()` returns the board's text, `served(counter)` the tally's count.

The program also has parts of its own: `SeniorLine`, which calls seniors first, and `LoudBoard`, which prints every `show`. It runs many panels at once, and they share nothing.
