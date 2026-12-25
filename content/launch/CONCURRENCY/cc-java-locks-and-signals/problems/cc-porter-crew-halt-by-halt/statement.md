A parcel train stops at `h` halts. The same `p` porters, each a thread of its own, travel with it. At every halt each porter loads some bags and reports the number. A porter must not start the next halt until **everyone** has finished this one.

**Write the class `PorterCrew`.**

- `PorterCrew(int porters, Note note)`
- `void load(int porter, int bags) throws Exception`: porter `porter` (from `1` to `p`) has loaded `bags` bags at the current halt. The call returns only after all `p` porters have called `load` for this halt.

For every halt, call `note.write(halt, total, busiest)` **exactly once**, before any porter's `load` of that halt returns:

- `halt` counts `1, 2, 3, ...`
- `total` is the sum of the bags of **this halt only**
- `busiest` is the porter with the most bags at this halt; if several tie, the smallest number

`Note` is already written: `interface Note { void write(int halt, long total, int busiest); }`. If the porters stay stuck, the program prints `STUCK`.
