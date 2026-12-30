**Write a class `Ledger` that keeps the money book of a village savings group, so that no transfer is lost, halved or doubled when the server crashes.**

A transfer is written as 2 entries: `[giver, -amount]` and `[taker, amount]`. The balance of a name is the sum of its entries, and 0 without any.

The program makes `Ledger(disk)`, at the start and again after each crash. **Only the disk survives a crash**; everything in the object is lost. Your `__init__` may read the disk.

- `disk.lines()` returns all saved lines, oldest first, each as `[id, entries]`.
- `disk.append(id, entries)` saves one line, with a list of one or more entries. A line is saved whole or not at all.

Write 2 methods:

- `transfer(id, giver, taker, amount)` returns `ok` or `short`.
  - If the transfer `id` is already in the book, return `ok` and append nothing. A repeat always has the same giver, taker and amount.
  - If the giver's balance is less than `amount`, return `short` and append nothing. The same `id` may be sent again later and is then judged anew. Only the name `bank` may go below 0; it is never short.
  - Otherwise write the transfer and return `ok`.
- `balance(name)` returns the balance.

**Crashes** come only inside `transfer`, at its first `append`: just before the line is saved, or just after. The call then ends without an answer, and nothing after that point runs. Do not catch it. The member may send the same transfer again, as a new line of the input.

**In Java, C++ and JavaScript.**

- `__init__` is the constructor.
- Java and C++: an entry is an `Entry` with `name` and `amount`, a saved line a `Line` with `id` and `entries`. Amounts and balances are `long` (`long long`).
- JavaScript: entries and lines are arrays, as they are written above.
- C++: keep `Disk& disk` as a reference, as the constructor gets it. A copy would be another object.
