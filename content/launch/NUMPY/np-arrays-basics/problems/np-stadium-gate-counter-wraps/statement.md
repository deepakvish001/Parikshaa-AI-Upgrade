A cricket stadium has `n` gates. Each gate counts people before lunch and after lunch in small machines that store numbers as `int16`, which holds only `-32768` to `32767`. When a sum goes past `32767`, it **wraps around** and comes back from the bottom: `32767 + 1` shows as `-32768`.

**Write `gate_totals(morning, evening)`.** Both are 1-D arrays of dtype `int16` and the same length. Return a tuple `(shown, real, bad)`:

- `shown`: an `int16` array, what the machine shows when it adds the two counts of each gate;
- `real`: an `int32` array with the true sum of each gate;
- `bad`: the number of gates where `shown` and `real` differ, as an integer.

Do not change the inputs. The program around your function reads the cases and prints the results.
