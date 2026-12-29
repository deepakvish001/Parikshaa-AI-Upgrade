**Write the class `CameraPool`**, which lends the cameras of a photo club, takes them back, and makes people wait while none is free.

- `CameraPool(cameras, cond)`: `cameras` is a list of different names, all free, and the program may change its list afterwards. `cond` works like a `threading.Condition`; use it as the only lock and the only place to sleep.
- `lend(person)` returns the name of the camera that has been free for the longest time; at the start this is the order of the list. While no camera is free, it sleeps. One person may hold several cameras.
- `give_back(person, camera)` returns `True` and makes the camera free if this person holds it now. Otherwise (never lent, already returned, held by another, unknown name) it returns `False` and changes nothing.
- `lent(person)` is for `with pool.lent(person) as camera:`. The camera is lent for the block and comes back when the block ends, **also when the block raises**. The exception must go on to the caller.
- `free()` returns a new list of the free cameras, the next one to lend first. The program may change this list.

The program around the class is written for you and makes every call in a thread of its own. Only one thread runs at a time: those you wake get their turn one by one, in the order in which they fell asleep, before the next call is made. If your code waits in any other way, the program prints `STUCK`. A call that raises something of its own prints `error`.
