A mine has `n` caves. Cave `1` is at the mouth, and every other cave was dug from an older cave, with a tunnel between the two. So there is exactly one route between any two caves.

In some caves the coal glows and makes the cave hotter. In others a fan makes it colder. The **heat** of a cave is counted from its normal temperature, so it can be negative. Every cave has a **speed**: its heat grows by this number in every minute, and it falls if the speed is negative. At minute `0` every cave has heat `0` and speed `0`.

Then `q` things happen. Line `j` happens exactly at minute `j` and is one of these:

- `1 v r`: from now on the speed of cave `v` is `r`. Its heat at minute `j` does not jump; at minute `j + 1` it is `r` more than at minute `j`.
- `2 u v`: a team wants to walk from `u` to `v` and asks how hot it gets.

**For every line of kind `2`, find the largest heat at minute `j` among all caves on the route from `u` to `v`**, with `u` and `v` too. The team gets the answer at once, so only the heat at this minute counts.

Write the function `hottestOnRoute(n, p, ops)` (in Python and C: `hottest_on_route`) that returns the answers in order.
