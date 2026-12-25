A bus depot has five lines of parked vehicles. Each line has a type:

| number | line | holds |
|---|---|---|
| `0` | AC gate | `AcBus` |
| `1` | ordinary gate | `Bus` |
| `2` | AC shed | `AcBus` |
| `3` | bus bay | `Bus` |
| `4` | open ground | `Vehicle` |

`AcBus extends Bus`, and `Bus extends Vehicle`. A vehicle may move to a line that can hold its line's type.

**Write the generic method `shift`:**

`static <T> int shift(Deque<? extends T> from, Deque<? super T> to, int k)`

It takes vehicles from the **front** of `from`, one by one, and puts each at the **back** of `to`. It stops after `k` vehicles, or earlier if `from` becomes empty. It returns how many it moved.

The program makes the five lines, adds the arriving buses, and calls `shift` for allowed pairs only, such as from the AC shed to the open ground.
