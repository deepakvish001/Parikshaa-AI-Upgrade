**Write `gate_totals(morning, evening)`.** Both are 1-D arrays of dtype `int16` and the same length. Return a tuple `(shown, real, bad)`:

- `shown`: an `int16` array, what adding the two counts in `int16` gives;
- `real`: an `int32` array with the true sum of each gate;
- `bad`: the number of gates where `shown` and `real` differ, as an integer.

`int16` holds only `-32768` to `32767`. A sum past `32767` **wraps around**: `32767 + 1` shows as `-32768`.

Do not change the inputs. The program around your function reads the cases and prints the results.
