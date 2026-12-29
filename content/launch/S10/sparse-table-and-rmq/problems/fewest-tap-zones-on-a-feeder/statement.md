A feeder has `n` poles, and the voltage at pole `i` is `a[i]`. **For each stretch `l..r`, find the smallest number of zones that covers it.**

- A zone is a set of poles next to each other.
- In every zone **the highest and lowest voltage differ by at most `D`**.
- `D` is the same for the whole feeder.
- Each pole of the stretch is in exactly one zone, and no zone goes outside the stretch.

Write the function `fewestZones(a, d, queries)` (in Python and C: `fewest_zones`) that **returns one count per query, in order**.
