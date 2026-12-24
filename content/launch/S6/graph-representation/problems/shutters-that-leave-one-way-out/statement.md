A school has `n` rooms, numbered `1` to `n`. Between every two rooms there is a shutter. In the morning **all shutters are closed**.

The peon does `q` actions. In one action he names two rooms `a` and `b` and **flips** their shutter: a closed shutter opens, and an open one closes. `a b` and `b a` mean the same shutter.

For safety, the principal watches the rooms with **exactly one** open shutter.

**After every action, find how many rooms have exactly one open shutter.**

Write the function `loneRooms(n, a, b)` (in Python and C: `lone_rooms`). Action `i` flips the shutter between `a[i]` and `b[i]`. It returns `q` numbers.
