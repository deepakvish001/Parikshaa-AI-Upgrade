**Add up the top share over every possible sharing of `n` identical packets among `k` groups, modulo `1000000007`.**

- The groups are numbered, and a group may get no packet. Every packet goes to some group.
- The **top share** of a sharing is the number of packets of the group with the most packets. Several groups may have it together.
- Two sharings are different if some group gets a different number of packets.

Write the function `biggestSum(n, k)` (in Python and C: `biggest_sum`) that returns this sum.
