## Problem

**Make each part after the parts that it needs, or say why that cannot work.**

```text
Input              Output
6                  yes
add app 2 db log   yes
add log 0          yes
add db 1 file      yes
add file 0         made file#1 with -
get app            made db#2 with file#1
get log            made log#3 with -
                   made app#4 with db#2 log#3
                   got app#4
                   got log#3
```

The app asks for db, and db asks for file. So file, db, log and app are made in this order. The later question for log gives the same object.

## Understand The Problem

- A recipe is a list of names and a maker. Adding makes nothing, so the order of adding is free.
- A name on the path of the walk is a circle. A name met before on another path is fine.
- Closing goes backwards, because a part may use its needs until it is closed.

> **Note:** Classes that ask for their needs never call each other's constructors. All of that moves here, to a single place.

## Coming Up With The Solution

### Example 1: a canteen with a counter, a till and a printer

The counter needs till and printer, the till needs printer. The walk makes printer 1, till 2 and counter 3. It meets the printer twice and makes it once. Closing goes 3, 2, 1.

**Why this example?** A shared part is the case that a careless check calls a circle.

### Brute force

Make the parts in the order they were added. It passes while a person keeps the list sorted, and a new need in the middle breaks it.

### Optimal

`get` first walks with a path and a set of fine names and makes nothing. If the walk ends well, a second walk makes the needs, then the part, and keeps it in a map that remembers its order. `closeAll` reads that map backwards.

```text
              Wiring ------------------> «interface» Maker
        add, get, closeAll    1 a name   make(parts): Part
                |                              ^
                | made, in order               |
                v                          NotingMaker
         «interface» Part                      |
          label, close                         | makes
                ^                              v
                +-------------------------- NotingPart
                                   (both the program's)
```

## Writing The Solution

Make one `Wiring`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n · d + e) for a get, d the depth of the needs and the extra space is O(n + e).

Common mistake: Checking and making in a single walk. The trouble may sit at the last need, and then the first parts are open and nobody will close them.

**Look at the whole plan before you build the first piece.**
