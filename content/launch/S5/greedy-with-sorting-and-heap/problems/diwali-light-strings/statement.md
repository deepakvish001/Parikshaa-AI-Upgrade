Diwali is a week away, and the residents of a long lane in Amritsar want every house on the lane lit up. The lane is a straight line, and house `i` stands at position `x[i]`, in metres from the start of the lane. Some houses share a gate, so two houses can stand at the same position.

The electrician, Gurdeep paaji, sells **`k` light strings**, and he cuts all of them from one roll, so **all `k` strings have the same length `L`** metres. A string hung from position `p` to position `p + L` lights every house with `p ≤ x[i] ≤ p + L`, both ends included. A string of length 0 is a single bulb, and it lights the houses at one spot. Strings may overlap, and a string may stay in the box.

The longer the strings, the more he charges, so the residents want them as short as possible.

**For each lane, print the smallest whole length `L` such that `k` strings of length `L` light every house.**

There are `t` lanes (test cases). Write the function `shortestString(pos, k)` (in Python and C: `shortest_string`) that returns this length for one lane. A lane can have up to `10^5` houses, and positions go up to `10^9`, so trying every length one by one is too slow.
