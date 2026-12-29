**Write the class `Pipeline`**: items go through a chain of stages that work at the same time, errors come out at the end, and no thread is left behind.

- `Pipeline(stages, room)`: `stages` is a list of functions with one argument. Each stage works in a thread of its own and calls its function for one item at a time. In front of a stage at most `room` items may wait.
- `run(items)` sends every item through all stages in their order: what one stage returns is given to the next. It returns a list with one pair for each item, in the order of `items`.
  - `(True, value)`: the item came through, and `value` is what the last stage returned.
  - `(False, error)`: a stage raised `ValueError` for this item, and `error` is that exception. The later stages do not see the item; the other items go on.

**Any other exception is a breakdown.** Then `run` raises this same exception object and returns nothing. If several items could break down, the exception of the item that comes **first in `items`** counts, so the items in front of a broken one still have to go through to the end.

When `run` ends, with a result or with an exception, all threads it has started must have ended. The same pipeline can be used again, also after a breakdown.

`items` can be read only once, one item after the other, and may be very long. Do not read it far ahead of the work, and stop reading after a breakdown.

You may use the standard library. The program around the class is written for you. If the stages do not work at the same time, or something waits for ever, it prints `STUCK`.
