**Write a class `PinDesk` that finds the post office of a PIN code and keeps questions about PIN codes that do not exist away from the database.**

There is no memory for a list of all real ones, so two helpers stand before the database: a row of bits, and a few **marks** that say "this PIN is not there".

The program makes one `PinDesk(pins, size, life, limit, find)`. `pins` lists the PIN codes (numbers) that exist now. `find(pin)` asks the database and returns the office's name or `None`.

**The bits.** There are `size` bits, all off at first. `spots(pin, size)` is given and returns a PIN's 3 spots, not always different: `pin % size`, `pin // 7 % size` and `pin % 1000 * 13 % size`. For each PIN that exists, turn its spots on. Bits are never turned off.

- `look(now, pin)` returns the office's name or `None`:
  1. If any of the PIN's spots is off, the PIN cannot exist. Return `None`: no question, no mark.
  2. If the PIN has a live mark, return `None` with no question. A mark made at `t` is alive while `now < t + life`; using it does not renew it.
  3. Otherwise ask `find`, even if the PIN is made up. If it returns `None`, make a mark at `now`. At most `limit` live marks are kept: if there would be more, drop the one that was made first.
- `opened(pin)`: this PIN exists from now on, and the next `look` must find it.

Keep no office names. Nobody tells the desk when an office closes: the bits stay on, and `find` returns `None`.

**In Java, C++ and JavaScript.**

- For `None`, `look` and `find` return `null` in Java and JavaScript, and `nullopt` in C++ (type `optional<string>`).
- Java: `find` comes as a `Finder`; `finder.find(pin)` asks the database. In C++ and JavaScript it is a function, `find(pin)`.
- `pins` is a `List<Integer>` in Java, a `vector<int>` in C++ and an array in JavaScript. `spots(pin, size)` returns an array of 3 numbers.
- `a // b` is division rounded down: `a / b` for whole numbers from 0 up in Java and C++, `Math.floor(a / b)` in JavaScript.
