**Sort the functions of `HostelUtils` into three classes**, so that one program can serve many hostels, each with its own numbers.

`HostelUtils` is in the starter and works, but only for one hostel: 10 rooms on a floor, a mess rate of 90, and so on. Its functions have nothing in common. The three new classes still lean on it and ignore the numbers they are given.

- `RoomPlan(perFloor)`: every floor has `perFloor` rooms. Rooms are numbered 1, 2, 3, … through the whole building, and the lowest floor is `0`.
  - `label(room)` returns the text `floor-place`, where `place` counts from 1 on each floor. With 10 rooms on a floor, room 12 is `1-2`.
  - `sameFloor(a, b)` tells whether two rooms are on one floor.
- `MessPlan(rate, rebate, least)`:
  - `bill(days, absent)` returns `days * rate`. If `absent` is at least `least`, it is less by `absent * rebate`.
- `LateFine(perDay, cap)`:
  - `fine(days)` returns `days * perDay`, but never more than `cap`.

The program keeps the objects of several hostels and uses them in turn. Each object must remember its own numbers. You may delete `HostelUtils`.

In Python the method is `same_floor`.

In Python the methods are `room_label`, `mess_bill` and `late_fine`.
