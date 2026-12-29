Design a list that can undo its latest entry and also remove its largest one.

At a shop counter the bill is typed line by line, and each line has one price.

- `add(price)`: add a line at the end of the bill. Return the number of lines on the bill now.
- `undo()`: remove the **latest** line that is still on the bill. Return its price.
- `strikeCostliest()`: remove the line with the highest price. If several lines have it, remove the one that was added **first**. Return its price.

`undo` and `strikeCostliest` return `0` when the bill is empty.

**Write the class `BillPad`** with the constructor `BillPad()` and these three methods. A call must not read through the whole bill. In Python and C the last method is `strike_costliest` (C also: `pad_new`).
