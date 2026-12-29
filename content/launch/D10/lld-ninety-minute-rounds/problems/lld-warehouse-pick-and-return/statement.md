**Write the class `Warehouse`**, which keeps goods on racks, promises them to orders, writes picking lists and takes returns. Invent any helper classes you like.

The interface `Walk` is given: `rank(rack, pieces)` returns a number for a rack that holds `pieces` pieces of the item to be picked. The picker goes to the rack with the smallest number first. The program has its own walks.

`Warehouse(walk)` starts without racks.

- `addRack(rack, room)`: a rack for at most `room` pieces in all, of any items. False if the name is known.
- `putAway(item, quantity)`: fills racks as far as they have room. Racks that already hold this item come first, then the others; in both groups in the order of adding. Returns a list of `rack:quantity` in the order of filling. **All or nothing**: if the free room of all racks is too small, nothing is stored and the list is empty.
- `available(item)`: pieces on the racks that are not promised to an open order.
- `reserve(order, item, quantity)`: promises pieces to an order; they stay on the racks. Many calls for one order add up. False, with nothing changed, if too few are available or the order was already picked. The first successful call opens the order.
- `pick(order)`: takes everything the order was promised off the racks. Items go in the order in which this order first reserved them. For each item, the racks that hold it are ranked once, before any piece of it is taken; on equal ranks the rack added first wins. Returns a list of `rack:item:quantity`, one entry for each rack used. Empty if the order is not open. A picked order is closed for good.
- `cancel(order)`: forgets an open order and its promises; the name can be used again. False if the order is not open.
- `takeBack(order, item, quantity, good)`: returns the first that fits: `unknown` if no such order was picked, `many` if all returns of this item from this order would be more than was picked, `full` if the pieces are good but cannot be put away, else `ok`. Good pieces are put away as in `putAway`. Damaged ones never go on a rack.
- `damaged(item)`: how many damaged pieces came back.
- `show(rack)`: a new list of `item:quantity` in alphabetical order, only items that are there; empty if unknown.

The program empties every list it gets after printing it. Python names: `add_rack`, `put_away`, `take_back`.
