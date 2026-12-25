A farm has two barns, numbered `1` and `2`. The program already declares `enum Crop { WHEAT, RICE, BAJRA, MAIZE, GRAM, MUSTARD }`.

**Write the class `Barn`.** A barn has a list of crops with their stock in kilograms. It starts empty. It must have these methods:

- `void add(Crop c, long x)` adds `x` kg of `c`, and puts `c` on the list if it is not there.
- `boolean take(Crop c, long x)`: if `c` is on the list with at least `x` kg, remove `x` kg and return `true`. Otherwise change nothing and return `false`. A crop whose stock becomes `0` **stays on the list**.
- `void clear(Crop c)` strikes `c` off the list, with whatever stock it had.
- `void pourInto(Barn other)` adds every listed crop (also one with `0` kg) to `other`, and leaves this barn with an empty list.
- `String report()` returns the listed crops as `NAME=kg`, separated by one space, **in the order the enum declares them**. For an empty list it returns `EMPTY`.

`main` is written for you: it reads the commands and calls your methods.
