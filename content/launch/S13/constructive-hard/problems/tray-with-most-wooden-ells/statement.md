A toy maker in Saharanpur cuts wooden pieces of one shape. A piece covers 4 squares: 3 squares in a straight line, and 1 more square that touches the side of one **end** square of the line. It looks like the letter L. A piece may be turned and may be flipped over.

```
#..   ###   ##.   ..#
#..   #..   .#.   ###
##.   ...   .#.   ...
```

He has a flat tray with `n` rows and `m` columns of squares, and as many pieces as he wants. Every piece must cover exactly 4 squares of the tray, and no two pieces may cover the same square. Squares may stay empty.

**Put as many pieces as possible on the tray and print the tray.** If there are several ways with the largest number of pieces, print any one of them.

Write the function `packTray(n, m)` (in Python and C: `pack_tray`) that returns the tray.
