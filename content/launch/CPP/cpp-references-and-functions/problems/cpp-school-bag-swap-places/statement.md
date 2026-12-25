A class teacher keeps `n` school bags in one row. Each bag has a weight. She asks the monitor to check pairs of bags, one pair at a time: a **front** bag and a **back** bag. If the front bag is **heavier** than the back bag, the two bags change places. Otherwise nothing moves.

**Write the function** `bool settleBags(int& front, int& back)`. It exchanges the two weights only when `front > back`, and returns `true` if it exchanged them, `false` if not.

The program around it reads the row, calls your function for each pair, and prints the number of exchanges and the final row. The front bag of a pair may stand anywhere, even after the back bag. Both may also be the same bag.
