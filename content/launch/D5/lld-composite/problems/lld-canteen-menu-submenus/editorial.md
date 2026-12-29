## Problem

**Print a menu of any depth and find an entry by its path.**

```text
Input                 Output
6                     added
menu - lunch          added
dish - tea 10         added
dish lunch thali 70   added
dish lunch tea 12     at -
show -                canteen
dish - tea 15         .lunch
                      ..thali 70
                      ..tea 12
                      .tea 10
                      taken
```

`canteen` stands at depth 0, its entries at 1 and the dishes of `lunch` at 2. The second `tea` for `canteen` is refused, because names are unique only inside one menu.

## Understand The Problem

- `lines(depth)` tells the entry where it stands. It does not need to remember it.
- `find(path)` always starts at the entry that is asked, so an empty path is the entry itself.
- The caller still uses its path list after the call.

> **Note:** This is the Composite pattern. A dish is the leaf, a menu the branch, and both keep the same promise.

## Coming Up With The Solution

### Example 1: the tea stall's board

`stall` holds `hot`, and `hot` holds `chai 8`. For `hot/chai`, `stall` sees `hot` and asks it for `chai`. `hot` sees `chai` and asks it for an empty path. The dish returns itself.

**Why this example?** No one had to know the whole tree, only the next name.

### Brute force

Keep a table from whole paths to prices. Printing then means counting slashes and sorting out the order, and an entry with two lines or with something hidden below it has no place in the table.

### Optimal

Give both classes the same three methods. A menu prints its name and asks each entry for its lines at `depth + 1`. For a path it picks the entry with the first name and passes on the rest as a new list. The depth and the path travel down as arguments, so a submenu works just as well alone.

```text
          «interface»
            Entry <-----------------+
   name, lines(depth), find(path)   | 0..*
     ^          ^          ^        |
     |          |          |        |
    Dish       Menu      Combo (the program's)
                |                   |
                +---- add(entry) ---+
```

## Writing The Solution

Make one `Menu`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) to show, O(d * w) to find and the extra space is O(n).

Common mistake: Going down only when the entry is a `Menu`. The program's combo has a dish below it too, and nobody would ever find it.

**Do your own step and hand the rest to the next object.**
