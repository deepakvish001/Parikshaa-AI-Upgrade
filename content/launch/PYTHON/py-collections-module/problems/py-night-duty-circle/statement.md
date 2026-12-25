The nurses of a ward stand in a circle for night duty. The order is kept as a line, and the nurse at the **front** is on duty.

**Write the class `DutyCircle`.** `DutyCircle(names)` starts with the given line, front first.
- `turn(k)`: if `k > 0`, do this `k` times: the last nurse moves to the front. If `k < 0`, do this `-k` times: the front nurse moves to the back.
- `go_home()`: the front nurse leaves. With nobody in the line nothing happens.
- `join(name)`: a nurse stands at the back.
- `front()`: returns the name at the front, or `-` if the line is empty.
- `line()`: returns all names, front first, as a list.

`k` can be far larger than the number of nurses. The code that reads the input and calls your class is written for you.
