Write `static <T> int shift(Deque<? extends T> from, Deque<? super T> to, int k)`: move vehicles one by one from the **front** of `from` to the **back** of `to`. Stop after `k`, or earlier if `from` becomes empty. Return how many you moved.

`AcBus extends Bus`, and `Bus extends Vehicle`. A vehicle may move to a line that can hold its line's type.

| number | line | holds |
|---|---|---|
| `0` | AC gate | `AcBus` |
| `1` | ordinary gate | `Bus` |
| `2` | AC shed | `AcBus` |
| `3` | bus bay | `Bus` |
| `4` | open ground | `Vehicle` |

The program makes the lines, adds arriving buses, and calls `shift` for allowed pairs only, such as AC shed to open ground.
