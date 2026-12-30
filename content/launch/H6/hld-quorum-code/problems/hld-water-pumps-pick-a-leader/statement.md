**Write a class `Controller` with which `n` water pump controllers of a housing society pick a leader by votes.**

The program makes `Controller(me, n, disk, send)`. Controllers are numbered from 0; `me` is its own number. `disk` is a dict with `term` (first 0) and `voted` (first `None`). Only `disk` survives a crash: the program then makes a new `Controller` with it. Change this same dict, never replace it.

Keep an attribute `state`: `"follower"` (also after a crash), `"candidate"` or `"leader"`. Call `send(to, message)` to send. **"To all"** means all other controllers, in rising order.

`wake()` is called after a long wait:

- A leader sends `("lead", term)` to all.
- A follower or a candidate adds 1 to `term`, becomes candidate, sets `voted` to `me`, and sends `("ask", term)` to all.

`receive(sender, message)` gets one message. **First, whatever its kind:** if its term `t` is larger than `term`, set `term` to `t` and `voted` to `None`, and become follower. Then, by kind:

- `("ask", t)`: always send back `("vote", term, yes)`. `yes` is `True` if `t` equals `term` and `voted` is `None` or `sender`; then set `voted` to `sender`. Otherwise it is `False`.
- `("vote", t, yes)`: it counts only if you are candidate, `t` equals `term` and `yes` is `True`. Count each controller once, and your own vote too. In a new term the count starts again. When more than half of `n` count, become leader and send `("lead", term)` to all.
- `("lead", t)`: if `t` equals `term` and you are candidate, become follower. Always send back `("heard", term)`.
- `("heard", t)`: nothing more.

Always send your own `term`, after the first step. Messages can come late, twice, in any order, or never. A crash can follow any call, so `disk` must be right by then.

**In Java, C++ and JavaScript.**

- Java: a message is a `Message` with `kind()`, `term()` and `yes()`. Send one with `send.accept(to, new Message("ask", term))`, a vote with `new Message("vote", term, yes)`. `disk` has `disk.term` and `disk.voted`; `None` is `null`. `state` is `State.FOLLOWER`, `State.CANDIDATE` or `State.LEADER`.
- C++: a message is a `Message` with `kind`, `term` and `yes`. Send one with `send(to, Message{"ask", term})`, a vote with `Message{"vote", term, yes}`. Keep `disk` as a `Disk&`, not a copy; `disk.voted` is an `optional<int>` and `None` is `nullopt`. `state` is `State::FOLLOWER`, `State::CANDIDATE` or `State::LEADER`.
- JavaScript: a message is an array, `["ask", term]` or `["vote", term, yes]`. `disk` is an object with `disk.term` and `disk.voted`; `None` is `null`.
- C++: keep `Disk& disk` as a reference, as the constructor gets it. A copy would be another object.
