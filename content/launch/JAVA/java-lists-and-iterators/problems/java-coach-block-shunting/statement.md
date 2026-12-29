Write `shunt(train, kind, l, r)`, which changes the list `train` of coach numbers (engine side first) on the block at positions `l` to `r` (from 1).

- `F l r`: take the block out and join it at the front.
- `B l r`: take the block out and join it at the back.
- `D l r`: detach the block; it leaves the train.

The coaches inside a moved block keep their order. You must change `train` itself.

The program prints the number of coaches after every command, with the first and last coach if not empty, and the whole train at the end.
