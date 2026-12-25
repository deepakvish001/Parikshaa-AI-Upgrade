A goods train is kept as a list of coach numbers, engine side first. The yard master gives commands on a **block**: the coaches at positions `l` to `r` (counted from 1).

- `F l r`: take the block out and join it at the front.
- `B l r`: take the block out and join it at the back.
- `D l r`: detach the block; it leaves the train.

The coaches inside a moved block keep their order.

**Write the method `shunt(train, kind, l, r)`.** It must change the list `train` itself. The program around it is written for you: after every command it prints the number of coaches, and also the first and last coach if the train is not empty. At the end it prints the whole train.
