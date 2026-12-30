**Write a class `Train` that sells the numbered seats of one train by parts of its route: hold a seat, take the payment, and let an unpaid hold end by itself.**

The program makes `Train(seats, stops, keep, age)`. Seats are numbered from 1 to `seats`, stops from 0 to `stops - 1`. A journey from `a` to `b` (`a < b`) uses every part between two neighbouring stops from `a` to `b`. So a seat can be sold from 0 to 3 and again from 3 to 5. `now` is in whole seconds and never goes back.

- `hold(now, name, a, b)`: keep one seat for this person and return its number, or `None` if no seat is free on the whole way from `a` to `b`. **If this name already has a live hold or a paid ticket, return that seat's number and change nothing**, whatever `a` and `b` say.
- `pay(now, name)`: if the name has a live hold, it becomes a paid ticket. Return `True` if the name now has a paid ticket, also when paid before. Otherwise return `False`.
- `cancel(now, name)`: if the name has a live hold or a paid ticket, its parts are free again at once: return `True`. Otherwise return `False`.
- `count(now, a, b)`: the number shown on the page: how many seats are free on the whole way from `a` to `b`. **It may be old, by a fixed rule:** the number worked out at time `t` for a pair `a, b` is returned for that pair while `now < t + age`, whatever happens to the seats. The next `count` after that works it out again.

**A hold made at `t` is live while `now < t + keep`.** Then its parts are free. A paid ticket never ends by itself. After an end or a cancel, the name can hold again.

**Which seat to give.** For each seat that is free from `a` to `b`, take its free stretch: the longest unbroken run of free parts that contains the journey. Give the seat with the **shortest** free stretch, so that long stretches stay whole. If equal, give the smaller number.

**In Java, C++ and JavaScript.**

- Java and C++: `hold` returns an `int`, and `0` stands for `None`, when no seat is free.
- JavaScript: `hold` returns the number of the seat, or `null` for `None`.
