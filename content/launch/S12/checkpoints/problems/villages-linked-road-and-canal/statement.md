**After every day, print the number of twin pairs of villages.**

- There are `n` villages and two networks, **roads** and **canals**. At the start there are none.
- Every day exactly one new link is finished: a road or a canal between two villages `u` and `v`. All links work both ways, and nothing is ever removed. Building the same link again changes nothing.
- Two villages are **road-connected** if one can go from one to the other using roads only, maybe through other villages. They are **canal-connected** in the same way using canals only.
- A pair is **twin** if it is road-connected and also canal-connected. A pair is unordered and has two different villages.

Write the function `linkedPairs(n, links)` (in Python and C: `linked_pairs`) that returns one number per day.
