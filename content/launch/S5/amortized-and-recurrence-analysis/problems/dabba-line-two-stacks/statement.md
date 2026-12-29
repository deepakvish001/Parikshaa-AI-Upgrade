Build a first-in, first-out queue of boxes from two stacks, **A** and **B**, and count how many boxes are moved.

You can touch only the **top** of each stack. The commands are:

- `+ x`: box `x` comes. Put it **on top of A**.
- `-`: give out the oldest box.
  - If B is **empty**, first move the boxes of A **one by one, from the top**, onto B until A is empty. Each box moved is **1 move**. Now the oldest is on top of B.
  - Then give away the top box of B and print its number.
  - If both are empty, print `EMPTY`; nothing moves.

While B still has boxes, A is **not** touched.

**Run the `q` commands in order. For every `-`, print the number of the box given out, or `EMPTY`. After the last command, print the total number of moves.**

Write the functions `pushDabba(x)` and `popDabba()` (in Python and C: `push_dabba` and `pop_dabba`). `popDabba()` returns the number of the box, or `-1` if both stacks are empty, and adds its moves to a counter.
