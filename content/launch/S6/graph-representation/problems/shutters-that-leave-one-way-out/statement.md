**After every action, find how many rooms have exactly one open shutter.**

- There are `n` rooms, numbered `1` to `n`. Between every two rooms there is a shutter. At first **all shutters are closed**.
- There are `q` actions. An action names two rooms `a` and `b` and **flips** their shutter: a closed one opens, an open one closes.
- `a b` and `b a` mean the same shutter.

Write `loneRooms(n, a, b)` (in Python and C: `lone_rooms`). Action `i` flips the shutter between `a[i]` and `b[i]`. It returns `q` numbers.
