**Write a class `BalanceCache` that keeps metro card balances for a while at a station, and lets them expire at slightly different times.**

At 9 in the morning thousands of balances are stored together. If all of them expired together, the database would get one huge wave of questions.

The program makes one `BalanceCache(life, spread)`. `now` is the time in whole seconds; it never goes back.

- `put(now, card, balance)` keeps the balance. Its **end** is `now + life + jitter(card, spread)`. For a card that is already there, the new balance and the new end replace the old ones.
- `get(now, card)` returns the balance if it is alive, else `None`. A balance is alive while `now < end`; at the second `end` itself it is dead. A `get` never moves the end. A balance of 0 is a real balance, not `None`.
- `sweep(now)` throws away every dead balance and returns the list of their cards: earliest end first, cards with the same end in alphabetical order. It returns `[]` when nothing is dead.

Only `sweep` reports dead balances: if a `get` met a dead one, the next `sweep` still lists it. If a new `put` replaced a dead one before the `sweep`, the old one is not listed.

`jitter(card, spread)` is given. It adds up place × `ord(letter)` over the card's name, with places counted from 1, and takes the remainder by `spread + 1`. So a card always gets the same jitter, from 0 to `spread`.

**In Java, C++ and JavaScript.**

- For `None`, `get` returns `null` in Java (type `Integer`) and JavaScript, and `nullopt` in C++ (type `optional<int>`).
- `sweep` returns a `List<String>` in Java, a `vector<string>` in C++ and an array in JavaScript; `[]` is an empty one.
- The usual order of strings (`compareTo` in Java, `<` in C++ and JavaScript) is the alphabetical order meant here.
- `ord(c)` is the code of a character: the `char` itself as a number in Java and C++, `c.charCodeAt(0)` in JavaScript.
