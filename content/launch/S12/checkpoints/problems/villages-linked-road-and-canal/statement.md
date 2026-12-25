A district has `n` villages. The panchayats build two networks: **roads** and **canals**. At the start there are none. Every day exactly one new link is finished: either a road or a canal between two villages `u` and `v`. All links work both ways, and nothing is ever removed. A link between the same two villages may be built again; it changes nothing.

Two villages are **road-connected** if one can go from one to the other using roads only, maybe through other villages. They are **canal-connected** in the same way using canals only. A pair of villages is **twin** if it is road-connected and also canal-connected.

**After every day, print the number of twin pairs.** A pair is unordered and has two different villages.

Write the function `linkedPairs(n, links)` (in Python and C: `linked_pairs`) that returns one number per day.
