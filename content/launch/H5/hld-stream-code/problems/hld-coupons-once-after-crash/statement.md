**Write a class `Worker` that keeps the coupon balances of a hostel mess from a log of messages, so that each message takes effect exactly once although the worker crashes at bad moments.**

The program makes `Worker(log, store)` and calls `run()`, which must handle all messages up to the end of the log and then return. In a crash the program throws the worker away with all it remembers, makes a new `Worker(log, store)` and calls `run()` again. Only the store lives on.

- `log.read(offset)` returns the message at `offset` (the first is 0), or `None` after the last one. A message is `(desk, number, "add", student, n)` or `(desk, number, "give", giver, taker, n)`.
- `store.load(name)` returns the whole number saved under `name`, 0 if there is none.
- `store.save(changes)` takes a dict of at most 4 names with their new whole numbers. It saves all of them together or, in a crash, none.

The rules for a message:

- **Repeat:** each desk numbers its messages 1, 2, 3 and so on, but may write one into the log again. A message whose number is not larger than one you have already handled from the same desk changes nothing.
- **`add`** raises the student's balance by `n`.
- **`give`** moves `n` coupons from giver to taker. If the giver has fewer than `n`, no balance changes and the message counts as refused; it is handled all the same.

Save each balance under the student's name and the number of refused messages under `#refused`. All other names you use must start with `#`.

**In Java, C++ and JavaScript.**

- A message is an object with `desk`, `number`, `kind` and `n`. When `kind` is `"add"` it has a `student`; when it is `"give"`, a `giver` and a `taker`. A field it does not have is `null` in Java and `""` in C++.
- After the last message `log.read` returns `null` in Java and JavaScript and `nullopt` in C++.
- `store.save` takes a `Map<String, Integer>` in Java, a `map<string, int>` in C++ and an object such as `{ asha: 6, ravi: 4 }` in JavaScript.
- C++: keep `Log& log` as a reference, as the constructor gets it. A copy would be another object.
