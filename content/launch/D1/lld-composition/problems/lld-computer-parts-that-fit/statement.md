**Write the classes `Computer`, `Processor` and `Memory`**, so that a computer is built from parts and refuses a part that does not fit.

The interface `Part` is given:

- `name()`, `kind()`, and `watts()`: the power it needs now
- `refusal(computer)`: an empty text when the part fits into this computer as it is now, otherwise one word that says why not

`Computer(socket, slots, supply)` starts without parts. `socket()` and `slots()` return what it was made with. `supply` is its power in watts.

- `add(part)` returns a word. It checks in this order: `twice` when a part of that name is in, then the word of `refusal`, then `power` when the watts of all parts together would pass `supply`. Otherwise the part goes in and the answer is `ok`. A refused part changes nothing.
- `remove(name)`: takes the part out and returns true; false when there is none. It asks no other part.
- `countOf(kind)`: how many parts of that kind are in.
- `powerNeed()`: the sum of the watts of its parts **now**. A part may change its watts while it is in. Parts then stay in, even if the sum passes `supply`.
- `names()`: the names in the order of adding.

`Processor(name, watts, socket)` has the kind `processor`. It refuses with `socket` when the computer has another socket, then with `full` when a processor is already in.

`Memory(name, watts)` has the kind `memory`. It refuses with `full` when all `slots()` hold memory.

The program has a part of its own, `Fan`, with its own kind and its own refusal. It changes the watts of its fans.

In Python the methods are `count_of` and `power_need`.
