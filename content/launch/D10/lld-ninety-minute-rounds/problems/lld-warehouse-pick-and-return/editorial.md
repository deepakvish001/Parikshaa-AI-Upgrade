## Problem

**Store goods, promise them, pick them on any walk and take them back, with the counts always right.**

```text
Input                 Output
11                    yes
house nearest         yes
rack a 10 2           a:10 b:4
rack b 10 9           yes
put rice 14           8
reserve o1 rice 6     no
available rice        a:rice:6
reserve o2 rice 9     rice:4
pick o1               ok
show a                10
back o1 rice 2 good
available rice
```

Rack `a` holds 10 and `b` holds 4. The nearer rack `a` gives all six pieces, then two good ones return to it.

## Understand The Problem

- Three questions stay apart: what lies on a rack, what is promised to an order, and which rack comes first.
- `available` is never stored. It is the pieces on racks less the open promises.
- A return is checked against the whole history of the order, not against one call.

> **Note:** Say early in the round that a reservation has no rack. It saves you most of the code.

## Coming Up With The Solution

### Example 1: one item on two racks

Racks `p` and `q` hold 3 and 5 pieces of tea. An order for 4 with the fullest rack first takes 4 from `q`. If the emptiest comes first, it takes 3 from `p` and 1 from `q`.

**Why this example?** The order and the racks are the same; only the walk was changed.

### Brute force

Fix a rack for each piece when it is reserved. Then goods that come later cannot help, a cancel must undo many small notes, and the walk decides on old numbers.

### Optimal

`Rack` guards its room, `Order` guards its promises and returns, and `Warehouse` joins them. Picking asks `Walk` for a rank and sorts. A new way to walk is a new class. A good return calls `putAway`, so the all-or-nothing rule lives in one place.

```text
                              «interface»
  Warehouse ------------------> Walk
   | addRack, putAway          rank(rack, pieces)
   | reserve, pick, cancel       ^   ^   ^
   | takeBack, show              |   |   |
   |                      the program's walks
   |---- 0..* ---> Rack    room, goods
   |                       free, add, take
   |---- 0..* ---> Order   promised, returned, picked
```

## Writing The Solution

Make one `Warehouse`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(r log r + o) for a call and the extra space is O(r + o).

Common mistake: Filling racks first and finding out later that the rest does not fit. Check the whole room before the first piece moves.

**Check everything first, then change everything, and give each number one owner.**
