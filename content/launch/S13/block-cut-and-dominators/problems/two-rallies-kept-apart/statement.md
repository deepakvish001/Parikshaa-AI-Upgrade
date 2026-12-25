A city has `n` localities and `m` two-way roads. Every locality can be reached from every other one. Locality `i` has `w[i]` thousand people.

Two rallies are planned for Sunday, and the traffic police must keep the two crowds apart. They have barricades for at most two roads. They close one or two roads so that the city falls into **exactly two parts**: inside each part everybody can still reach everybody by open roads, and no open road joins the two parts.

**Find the smallest possible difference between the number of people in the two parts, in thousands.** If closing one or two roads can never split the city into exactly two parts, the answer is `-1`.

Write the function `fairestSplit(n, w, links)` (in Python and C: `fairest_split`) that returns this number.
