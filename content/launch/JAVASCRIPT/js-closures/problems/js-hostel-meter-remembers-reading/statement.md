A hostel has `n` rooms, each with its own electricity meter. The warden types in new readings from time to time and wants to know the units used.

**Write the function `makeMeter(start)`.** It returns a function `read(value)` for one room. `start` is the first reading of that room.

- If `value` is not smaller than the last accepted reading, `read` returns the difference and remembers `value` as the last accepted reading.
- If `value` is smaller, the warden typed it wrong: `read` returns `-1` and remembers nothing new.

Every room remembers its own reading.
