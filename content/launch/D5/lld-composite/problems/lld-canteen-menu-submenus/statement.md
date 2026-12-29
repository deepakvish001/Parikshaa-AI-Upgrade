**Write the classes `Dish` and `Menu`**, so that a menu can hold dishes, other menus and kinds of entry that you have never seen, and can print itself and find an entry by its path.

The interface `Entry` is given:

- `name()`: the name of this entry.
- `lines(depth)`: the list of lines that show this entry. Each line starts with `depth` dots.
- `find(path)`: `path` is a list of names that leads down **from** this entry. An empty path means the entry itself. Returns the entry, or nothing (`None`, `null`, `nullptr`) when there is none.

You write:

- `Dish(name, price)`: one line, the name, a space and the price, like `..tea 10`. Nothing is below a dish.
- `Menu(name)`: first a line with its name, then the lines of its entries, one dot deeper, in the order of adding.
  - `add(entry)` puts any `Entry` at the end and returns `true`. When the menu itself already has an entry of that name, it changes nothing and returns `false`. The same name in another menu is fine.
  - `find(path)` returns the very object that was added, not a copy. The path belongs to the caller: do not change it.

The program has an `Entry` of its own, `Combo`: it shows two lines, and one free dish can be found below it. `Menu` must not ask which class an entry is.
