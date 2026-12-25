`n` fishing boats are anchored at sea. Boat `i` is at `x` metres east and `y` metres north of the lighthouse. The radios are weak: two boats can talk directly only if their east distance is **at most `X`** and their north distance is **at most `Y`**. A message can be passed on from boat to boat.

A **group** is a largest set of boats in which every boat can reach every other, directly or through others. **Find the number of groups and the number of boats in the biggest group.**

Write the function `radioGroups(X, Y, boats)` (in Python and C: `radio_groups`) that returns both numbers.
