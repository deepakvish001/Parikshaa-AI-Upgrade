Write the class `LabBench`, where a seat holds at most one microscope kit and a kit is in exactly one place.

Given: `struct Kit { int id; }`, made with `Kit(id)`; `Kit::alive` counts existing kits.

- `LabBench(int n)`: seats `1` to `n`, all empty.
- `void give(int seat, int id)`: a new kit at the seat. A kit that was there is destroyed.
- `void shift(int from, int to)`: the kit of `from` goes to `to`; the old kit of `to` is destroyed. **If `from` is empty or `from == to`, nothing happens.**
- `std::unique_ptr<Kit> takeOut(int seat)`: hand the kit to the caller and leave the seat empty. An empty seat gives an empty pointer.
- `int at(int seat) const`: the id of the kit there, or `-1`.
