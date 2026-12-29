Write `strike(part)`, where `part` is `line.subList(l - 1, r)` of a `LinkedList` of records; your changes must change `line`. A record is a book number, and `0` is a **strike slip**.

Walk the window once from left to right. At each strike slip:
1. remove the slip;
2. remove the record now just before the slip's place, **inside the window**, if any;
3. also remove the record that stood just after the slip, inside the window, if it is a book. If it is another slip, it stays and is handled next.

Records outside the window are never touched. Then walk on with what is left.

The program prints after every window how many records are left in the whole row, and the row at the end.
