Many states are 2 numbers: a cell (row, col), a point (x, y), or a robot at (x, y) facing 1 of 4 directions. A hash set wants 1 key. There are 3 good ways to give it one.

**1. Pack the pair into 64 bits.** If `0 ≤ y < M`, then `x * M + y` is different for different pairs, because y is the remainder and x is the quotient. Compute it in `long long` or `long`: write `(long long)x * M`, never `x * M` in `int`. For negative coordinates, shift first: `(x + OFF) * M + (y + OFF)` with `OFF = 10^9` and `M = 2·10^9 + 1`. The biggest key is then about 4·10^18, below the `long long` limit of about 9.2·10^18.

**2. C++ `set<pair<int,int>>`.** It needs no hash, keeps the pairs sorted, and costs O(log n) per step. `unordered_set<pair<int,int>>` does not compile until you write your own hash, so the packed key is simpler.

**3. Java `record Point(int x, int y)`.** A record gets `equals` and `hashCode` from its fields, so `HashSet<Point>` works. A plain class without them compares objects by identity, and `contains(new Point(1, 2))` says `false` even when that point is in the set.

**Bad keys** look fine on small tests. `x * 100 + y` breaks when y can be 100 or more. `x + y` and `x ^ y` give (1, 5) and (5, 1) the same key. A string like `"1,5"` works, but building it costs much more than 1 multiplication.

**Worked example 2.** A cinema in Indore has rows 1..30 and up to 150 seats in a row. The bookings are `(2, 5) (2, 6) (1, 105) (3, 5) (2, 5) (3, 6) (3, 7) (1, 104)`. The packed key with `M = 1000003` and the pair set both find 1 double booking, (2, 5), and 7 distinct seats. The key `r * 100 + c` turns (1, 105) into 205, the same number as (2, 5). It reports a false double booking and only 6 seats.

Then, for each seat, the program asks about its neighbour (r, c + 1). 4 seats have a booked right neighbour: (1, 104), (2, 5), (3, 5) and (3, 6). In Java the record set has no order, so the program sorts its seats before printing them.

> **Note:** The same idea stores visited states. A walk on a grid keeps `visited` as a set of packed cells. A state with 3 numbers, like (x, y, d) with d from 0 to 3, packs as `(x * M + y) * 4 + d`.
