**Write a class `Site` that shows exam results to students near it: nothing before the opening, and every corrected result from the same second as all other sites.**

The board's office numbers its messages 1, 2, 3, … and sends each one to every site. On the way a message can be late, come twice, come out of order, or be lost. The program makes one `Site(opening)` for each site; `opening` is the second from which students may see results. Times are whole seconds. `roll` and `no` are whole numbers, `text` is a word.

- `put(no, roll, text, start)`: message `no` has arrived. It says: from second `start` on, the result of `roll` is `text`. A corrected result is simply a new message for the same `roll`.
- `promise(last, until)`: the office says that every message with a number above `last` has a `start` of `until` or later. This also holds for messages it has not written yet, and it is always true. A site can get many promises, and an old one can come after a newer one.
- `ask(now, roll)`: a student asks for a result. Return the first of these that fits:

1. `"wait"` if `now` is before `opening`. This holds for every `roll`, whether the site knows it or not.
2. `"origin"` if the site is not **sure**. It is sure when at least one promise it ever got has `now < until`, and the site holds all messages from 1 to the `last` of that same promise. (The student is then sent to the office.)
3. The `text` for this `roll`. Look at the messages for `roll` that the site holds and whose `start` is not after `now`, and take the one with the latest `start`. If several have that `start`, take the one with the highest number.
4. `"unknown"` if there is no such message.

`put` and `promise` return nothing. A message that comes twice is the same both times.

**In Java, C++ and JavaScript.**

- The class and its methods have the same names in all three languages.
- Java and C++: every number is an `int`. `ask` returns a `String` (`string`).
- C++: the program copies a `Site` when it makes the list of sites, so do not put a `unique_ptr` in it.
