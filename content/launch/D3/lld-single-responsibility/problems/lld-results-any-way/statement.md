**Take the sending out of `Student` and let `ResultOffice` send a result in many ways.**

In the starter, `Student` keeps marks and also writes and sends the SMS. The office holds one phone only. Now a school has SMS, mail and a notice board, and more will come.

The interface `Way` is given. It has one method, `deliver(text)`. It returns `true` when the text was delivered and `false` when this way refuses. The program has the ways; you write none.

- `Student(name)` knows marks and nothing about sending.
  - `name()` returns the name.
  - `addMark(subject, mark)`: a second mark for the same subject replaces the first.
  - `average()`: the average over the subjects, rounded down, `0` without marks.
  - `passed()`: `true` when there is at least one mark and no mark is under `35`.
- `ResultOffice()` starts without ways.
  - `addWay(way)` attaches a way. There may be many, also of the same kind.
  - `send(student)` gives the text to **every** way once, in the order of attaching, and returns how many delivered it. A way that refuses does not stop the next ones. Without ways the answer is `0`.

The text is name, average and `pass` or `fail`, like `asha 72 pass`, made from the marks at the moment of sending.

The program runs two offices, `day` and `night`. Each has its own ways.

In Python the methods are `add_mark` and `add_way`.
