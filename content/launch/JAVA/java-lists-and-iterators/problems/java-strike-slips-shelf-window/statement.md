A library keeps a row of issue records. Each record is a book number, and a `0` is a **strike slip**. A clerk is given a window of the row, positions `l` to `r`, and walks it once from left to right. At each strike slip:

1. the slip is removed;
2. the record that now stands just before the slip's place, **inside the window**, is removed too, if there is one;
3. the record that stood just after the slip, inside the window, is removed as well if it is a book. If it is another slip, it stays and is handled next.

Records outside the window are never touched. The walk then goes on with the records that are left.

**Write the method `strike(part)`.** `part` is `line.subList(l - 1, r)` of a `LinkedList`, and your changes to it must change `line`. The program around it is written for you. After every window it prints how many records are left in the whole row, and at the end it prints the row.
