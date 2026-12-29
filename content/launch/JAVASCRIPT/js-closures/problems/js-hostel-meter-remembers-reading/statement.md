**Write the function `makeMeter(start)`.** It returns a function `read(value)` for one room's electricity meter. `start` is the first reading of that room.

- If `value` is not smaller than the last accepted reading, `read` returns the difference and remembers `value` as the last accepted reading.
- If `value` is smaller, it was typed wrong: `read` returns `-1` and remembers nothing new.

Every room remembers its own reading.
