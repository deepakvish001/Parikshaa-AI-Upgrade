A village keeps a record of `n` people as a family tree. Person `1` is the oldest ancestor. Every other person `i` is a child of an earlier person `p` (`p < i`). The **generation** of a person is the number of steps up to person 1.

The sarpanch wants two people for a game who are in the **same generation** but have **different parents**.

**Among all such pairs, find the smallest difference of their ages, or `-1` if there is no such pair.**

Write the function `closestAges(n, parent, age)` (in Python and C: `closest_ages`) that returns this difference.
