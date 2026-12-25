A rescue team must get from village `1` to village `n` as fast as possible. They can walk, or be flown by a helicopter.

**Walking.** The footpaths work in both directions, and each takes some minutes.

**Flying.** The helicopter can take the team from any village `u` to any other village `v`. There are `B` kinds of fittings (snow skids, a winch and so on), numbered `0` to `B − 1`. Village `i` needs a set of them, given as a number `need_i`: its bit `b` is `1` if landing there needs fitting `b`.

At every village `u` a helicopter is waiting, already fitted with exactly the fittings that `u` needs. Before flying to `v`, the crew must **bolt on every fitting that `v` needs and `u` does not**; bolting fitting `b` takes `p_b` minutes. Taking fittings off takes no time. The flight itself always takes `F` minutes.

**Find the fewest minutes to get from village 1 to village n.** The team may fly any number of times and mix flights with walking.

Write the function `rescueTime(n, fare, price, need, paths)` (in Python and C: `rescue_time`) that returns this time. `fare` is `F`.
