Print a **right-aligned triangle** of n rows: row i has n − i spaces and then i stars, so the last star of every row is in column n. For n = 3:

```text
  *
 **
***
```

The starter has the right star loop, but its space loop uses the wrong count.

1. Trace the starter by hand for n = 3. How many spaces does row 1 get? And row 3?
2. Fill the row table for n = 3: spaces should be 2, 1, 0. Which formula of i gives that?
3. Fix the one condition and run both samples again. Check that no row has a space after its last star.
