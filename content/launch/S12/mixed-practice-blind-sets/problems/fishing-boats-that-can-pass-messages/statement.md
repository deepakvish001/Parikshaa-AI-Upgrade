**Find the number of groups and the number of boats in the biggest group.**

- There are `n` boats at sea. Boat `i` is at `x` metres east and `y` metres north of the lighthouse.
- Two boats can talk directly only if their east distance is **at most `X`** and their north distance is **at most `Y`**.
- A message can be passed on from boat to boat.
- A **group** is a largest set of boats in which every boat can reach every other, directly or through others.

Write the function `radioGroups(X, Y, boats)` (in Python and C: `radio_groups`) that returns both numbers.
