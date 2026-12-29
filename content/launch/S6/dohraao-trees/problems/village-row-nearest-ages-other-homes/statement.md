**Among all pairs of people who are in the same generation but have different parents, find the smallest difference of their ages, or `-1` if there is no such pair.**

- A family tree has `n` people. Person `1` is the oldest ancestor. Every other person `i` is a child of an earlier person `p` (`p < i`).
- The **generation** of a person is the number of steps up to person 1.

Write `closestAges(n, parent, age)` (in Python and C: `closest_ages`) that returns this difference.
