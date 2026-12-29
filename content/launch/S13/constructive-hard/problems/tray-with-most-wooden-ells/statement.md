**Put as many L pieces as possible on a tray with `n` rows and `m` columns, and print the tray.** If there are several ways with the largest number of pieces, print any one of them.

A piece covers 4 squares: 3 squares in a straight line, and 1 more square that touches the side of one **end** square of the line. A piece may be turned and may be flipped over.

```
#..   ###   ##.   ..#
#..   #..   .#.   ###
##.   ...   .#.   ...
```

- You have as many pieces as you want.
- Every piece must cover exactly 4 squares of the tray, and no two pieces may cover the same square.
- Squares may stay empty.

Write the function `packTray(n, m)` (in Python and C: `pack_tray`) that returns the tray.
