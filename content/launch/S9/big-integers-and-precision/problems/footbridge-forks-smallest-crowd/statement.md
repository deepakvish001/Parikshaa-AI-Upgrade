**Find the smallest positive number of people for which every split, everywhere in a tree, comes out in whole people.** Print it in full. It can have thousands of digits.

- There are `n` points joined like a tree. Point `1` is the entry gate. Every other point `i` is reached from exactly one earlier point `parent[i]`.
- The points reached directly from a point are its **ways on**. A point with no way on is an exit.
- A crowd enters at the gate. At every point with `c` ways on, the people there split into `c` groups of **exactly the same size**, one group for each way.

Write the function `smallestCrowd(n, parent)` (in Python and C: `smallest_crowd`) that returns the number: a whole number in Python, and its decimal text elsewhere.
