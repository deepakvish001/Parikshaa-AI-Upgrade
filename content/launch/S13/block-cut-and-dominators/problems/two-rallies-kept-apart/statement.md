**Close one or two roads so that the city falls into exactly two parts, and find the smallest possible difference between the number of people in the two parts, in thousands.** If closing one or two roads can never split the city into exactly two parts, the answer is `-1`.

- There are `n` localities and `m` two-way roads. Every locality can be reached from every other one.
- Locality `i` has `w[i]` thousand people.
- In **exactly two parts** means: inside each part everybody can still reach everybody by open roads, and no open road joins the two parts.

Write the function `fairestSplit(n, w, links)` (in Python and C: `fairest_split`) that returns this number.
