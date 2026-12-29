Write the class `Barn`; a farm has two, numbered `1` and `2`. `enum Crop { WHEAT, RICE, BAJRA, MAIZE, GRAM, MUSTARD }` is declared. A barn has a list of crops with stock in kilograms, empty at first.

- `void add(Crop c, long x)`: add `x` kg of `c`, listing `c` if not there.
- `boolean take(Crop c, long x)`: if `c` is listed with at least `x` kg, remove `x` kg and return `true`; else change nothing and return `false`. A crop at `0` **stays listed**.
- `void clear(Crop c)`: strike `c` off the list, with its stock.
- `void pourInto(Barn other)`: add every listed crop (also `0` kg ones) to `other`, and leave this barn's list empty.
- `String report()`: listed crops as `NAME=kg`, separated by one space, **in the order the enum declares them**; `EMPTY` for an empty list.

`main` is written.
