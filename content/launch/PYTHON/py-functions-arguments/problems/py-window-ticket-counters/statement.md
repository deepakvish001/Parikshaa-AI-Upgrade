A small railway station sells platform tickets at several windows. All money goes into **one cash box**, the global variable `cash`. The price of a ticket is the global variable `fare`, and the station master may change it at any time.

**Write `open_window()` and `close_day()`.**

- `open_window()` returns a function `sell(count)`. Every window remembers **its own** number of tickets sold, starting at `0`. A positive `count` sells tickets and a negative one takes tickets back. Money is `count * fare` at the fare of this moment, added to `cash`. `sell` returns the window's new number of tickets. If that number would go below `0`, it changes nothing and returns `None`.
- `close_day()` returns the money in `cash` and sets `cash` to `0`. The windows keep their ticket numbers.

`cash` may become negative after refunds at a higher fare. The program around your functions is written for you and reads `cash` itself.
