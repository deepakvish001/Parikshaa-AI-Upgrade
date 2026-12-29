**Write the class `Printer`, which gives one printer object for each floor**, however often somebody asks, and lets two floors share a printer.

An office tower has the floors `1` to `30`. These four methods are static:

- `Printer.forFloor(floor)` returns the printer of that floor. The first ask makes it, every later ask returns the same object. For any other number it returns nothing (`null`, `None`, `nullptr`) and makes nothing.
- `Printer.share(floor, other)`: from now on `floor` uses the printer of floor `other`; that one is made if it is not there yet. Returns `true`. It is refused, returns `false` and **makes nothing**, when one of the numbers is not a floor, when both are equal, or when `floor` already has a printer, its own or a shared one.
- `Printer.floors()` returns a list of all floors that have a printer, own or shared, smallest first. The list belongs to the caller: the program empties it after use.
- `Printer.made()` returns how many printer objects were made.

A printer has its own waiting line of papers:

- `home()` returns the floor for which it was made.
- `add(paper)` puts a paper at the end of the line.
- `printNext()` takes out the first paper and returns it, or `-` when none waits.
- `waiting()` returns how many papers wait.

In Python the names are `for_floor` and `print_next`. In C++ `forFloor` returns a `shared_ptr`.
