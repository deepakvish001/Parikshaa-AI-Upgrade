**Write the class `ExamDesk`**, which seats a student on exam day by asking four small systems, so that nobody else has to know them.

These classes are given, above your part:

- `Students`: `classOf(roll)` returns the class, or `0` for an unknown roll number.
- `Fees`: `due(roll)` returns the rupees still to pay.
- `Seating`: `seatOf(roll)` returns the seat, or `0` when the student has none; `free()` counts the free seats; `give(roll)` gives the lowest free seat and returns it; `giveBack(roll)` frees the student's seat.
- `Papers`: `paperFor(klass, seat)` returns the code of the paper.

You write `ExamDesk(students, fees, seating, papers)` with three methods:

- `arrive(roll)` returns a text, the first that fits:
  1. `unknown`: the roll number is not known.
  2. `fees`: something is still due.
  3. `full`: the student has no seat and none is free.
  4. `seat S paper P`. A student who has a seat keeps it; otherwise the desk gives one.
- `arriveGroup(rolls)` seats a group of friends, **all or nobody**. If someone is unknown or has fees due, or the seats do not suffice for those **without** a seat, it returns false and `give` is not called at all. Otherwise it gives seats in the order of the list and returns true. The roll numbers in a group are all different.
- `leave(roll)` gives the seat back and returns true. Without a seat it returns false.

Two desks, `a` and `b`, work over **the same four objects**, and the office gives seats without any desk.

In Python: `class_of`, `seat_of`, `give_back`, `paper_for`, `arrive_group`.
