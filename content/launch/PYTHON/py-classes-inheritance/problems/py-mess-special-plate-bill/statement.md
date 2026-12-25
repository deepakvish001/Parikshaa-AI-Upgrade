A hostel mess sells plain plates, special plates and feast plates. The class `Plate` is written for you: it has a name, a count `served`, a price `Plate.base` shared by all plates, and the methods `cost()`, `label()` and `serve()`.

**Write two classes.**

- `SpecialPlate(Plate)`, made as `SpecialPlate(name, extra)`. Its `cost()` is the cost of a plain plate plus `extra`. Its `label()` is the plain label followed by `+`.
- `FeastPlate(SpecialPlate)`, made as `FeastPlate(name, extra, sweet)`. Its `cost()` is the cost of the special plate plus `sweet`. Its `label()` is the special label followed by `!`.

The price `Plate.base` **can change while the program runs**, and every plate must follow the new price at once. `serve()` must keep working for all three kinds.
