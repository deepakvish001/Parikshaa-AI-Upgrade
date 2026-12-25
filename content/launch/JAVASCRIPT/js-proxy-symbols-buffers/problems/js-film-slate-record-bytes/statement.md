A camera writes its notes into one `ArrayBuffer` of `n` slots, `8` bytes each. Slot `i` starts at byte `8 * i`:

- bytes 0 and 1: `scene`, unsigned 16 bits, **high byte first**;
- byte 2: `take`, unsigned 8 bits;
- byte 3: `mood`, signed 8 bits;
- bytes 4 to 7: `frames`, unsigned 32 bits, **low byte first**.

**Write the class `TakeLog`.** `new TakeLog(buffer)` works on that buffer; other code reads and writes the same bytes.

- `log.record(i)` returns an object for slot `i` with the fields `scene`, `take`, `mood` and `frames`. It holds **no copy**: every read and write goes to the buffer. A number too big or too small for a field wraps around, as in typed arrays.
- `JSON.stringify` of a record shows the four fields in that order.
- Writing any other field throws a `TypeError`.
- Looping over `log` (`for...of`, spread) gives the records of the slots whose `take` is not `0`, in slot order.
