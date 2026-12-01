At Dadar station, Ganpat kaka collects tiffin boxes (dabbas) from the trains and hands them to the delivery boys. The rule of his corner is fair: **the dabba that came first is given out first.**

But his corner is tiny. He has only two deep crates, **A** and **B**, and he can reach only the **top** dabba of a crate. So he works like this:

- `+ x`: a dabba with number `x` comes. He puts it **on top of crate A**.
- `-`: a delivery boy asks for the oldest dabba.
  - If crate B is **empty**, Ganpat kaka first takes the dabbas out of crate A **one by one, from the top**, and puts each one on top of crate B, until A is empty. Each dabba carried from A to B is **1 move**. Now the oldest dabba is on top of B.
  - Then he gives away the top dabba of B and says its number.
  - If both crates are empty, he says `EMPTY`, and nothing moves.

If crate B still has dabbas, he does **not** touch crate A: the top of B is already the oldest dabba.

**Run the `q` commands in order. For every `-`, print the number of the dabba given out, or `EMPTY`. After the last command, print the total number of moves.**

Write the functions `pushDabba(x)` and `popDabba()` (in Python and C: `push_dabba` and `pop_dabba`). `popDabba()` returns the number of the dabba, or `-1` if both crates are empty, and adds the moves it makes to a counter.
