A task says: if a cell is 0, make its whole row and column 0. The trap is to write zeros while you scan. A new 0 then looks like an old one and clears more rows and columns.

The safe way has 2 phases: first **find** the rows and columns to clear, then **clear** them. With 2 arrays `zeroRow[n]` and `zeroCol[m]`, that costs O(n + m) extra memory.

To use O(1) extra memory, keep those flags inside the grid itself. Row 0 holds the column flags, and column 0 holds the row flags. Row 0 and column 0 need flags of their own too, so we keep 2 booleans for them:

```text
row0 = row 0 has a 0;  col0 = column 0 has a 0
for i >= 1, j >= 1:  if a[i][j] == 0:  a[i][0] = 0, a[0][j] = 0
for i >= 1, j >= 1:  if a[i][0] == 0 or a[0][j] == 0:  a[i][j] = 0
if row0: clear row 0
if col0: clear column 0
```

The order matters. The second loop reads the flags in row 0 and column 0, so clear those last. If row 0 has a 0 and you clear it first, every `a[0][j]` becomes 0, and the second loop wipes the whole grid.

Why 2 booleans and not 1? The cell `a[0][0]` sits in both row 0 and column 0. It cannot say "row 0 has a 0" and "column 0 has a 0" separately.

**Worked example 4**, two sections below, does this for solar panels on a hostel roof.

> **Note:** "In place" means O(1) extra memory, not one pass. Reading the grid a few times is fine.
