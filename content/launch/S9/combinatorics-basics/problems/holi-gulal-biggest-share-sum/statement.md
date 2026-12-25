It is Holi, and `n` identical packets of gulal are shared among `k` groups of children. The groups are numbered, and a group may get no packet at all. Every packet goes to some group.

The group with the most packets will be the most colourful. In one sharing, call the number of packets of that group the **top share**. Several groups may have it together.

**Add up the top share over every possible sharing**, modulo `1000000007`. Two sharings are different if some group gets a different number of packets.

Write the function `biggestSum(n, k)` (in Python and C: `biggest_sum`) that returns this sum.
