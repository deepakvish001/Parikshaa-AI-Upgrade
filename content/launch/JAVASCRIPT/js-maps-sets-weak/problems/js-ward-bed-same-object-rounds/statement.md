A hospital names a bed by two numbers: ward and bed number. Every day a morning list and a night list of beds are made, as `Set`s of **bed objects**. A `Set` compares objects by identity, not by contents, so the same bed must always be the very same object.

**Write the class `BedBook`** with:

- `bed(ward, no)`: returns a frozen object `{ ward, no }`. For the same two numbers it must return **the same object** every time, on every day; for different numbers a different object.
- `compare(morning, night)`: gets two `Set`s of bed objects and returns an array of three arrays of bed objects: the beds in both (in the order of `morning`), the beds only in `morning` (in its order), and the beds only in `night` (in its order).

The program builds the sets with your `bed` method. After each day it also prints how many different bed objects it has received from you so far.
