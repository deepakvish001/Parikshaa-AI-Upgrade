A post office keeps the savings of `n` people in one book. Two windows work at the same time, and an auditor sometimes walks in while a clerk is in the middle of writing.

**Write the class `PostBank`** with `PostBank(Book book, int n)`. The only way to read or change money is `book.get(a)` and `book.set(a, value)` for accounts `1..n`.

- `void deposit(int a, long x)` adds `x` to account `a`.
- `boolean transfer(int from, int to, long x)` moves `x` and returns `true`. If `from` has less than `x`, it changes nothing and returns `false`.
- `long audit()` returns the sum of all `n` accounts.

Every method must behave as if it ran **alone**, using `synchronized`. No money may be lost, no account may go below `0`, and an audit must never see a transfer half done.

The program around the class is written for you. Each round has two requests. The first clerk is paused in the middle of its work, the second clerk starts, and then the first goes on. So the first request always counts as done first.
