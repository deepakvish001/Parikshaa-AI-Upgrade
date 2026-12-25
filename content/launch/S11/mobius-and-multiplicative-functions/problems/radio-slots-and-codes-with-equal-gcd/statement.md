A radio station has programme slots `1, 2, ..., n` in a day. Slot `i` plays a song with code `a_i`.

The pair of slots `i < j` is an **echo pair** if the slot numbers share exactly as much as the codes do: `gcd(i, j) = gcd(a_i, a_j)`.

**Count the echo pairs.** If there is none, the answer is `0`.

Write the function `countEchoPairs(codes)` (in Python and C: `count_echo_pairs`), where `codes[0]` is the code of slot 1.
