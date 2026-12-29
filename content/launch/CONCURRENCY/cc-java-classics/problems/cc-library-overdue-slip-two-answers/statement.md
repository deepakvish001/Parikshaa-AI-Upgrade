**Write `static CompletableFuture<String> slip(CompletableFuture<Integer> days, CompletableFuture<Integer> category, Desk desk)`** in the class `Slips`. `days` is how many **days** ago a book was lent and `category` (`1` to `5`) is its category. The answers come in any order. When you are called, neither future is done. Return at once a future that will hold the text of the overdue slip.

The `desk` has four steps. Each of them must be called exactly once:

- `int late(int days)` as soon as `days` is known,
- `int perDay(int category)` as soon as `category` is known,
- `int fine(int lateDays, int perDay)` as soon as both results above exist,
- `String print(int fine)` right after `fine`; its text is the result of your future.

`join`, `get` and `getNow` are not allowed inside `slip`. The program around the class is written: it completes the two futures itself, in the order given, and shows which steps have run after each.
