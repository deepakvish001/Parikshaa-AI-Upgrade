There are `n` meters in a row, and meter `i` has a load of `a[i]` watts. A **group** is one or more meters next to each other. **Count the groups whose score is at least `T`.**

- The **common block** of a group is the largest number of watts that divides every load of the group.
- The **score** is the common block multiplied by the number of meters in the group.
- Two groups are different when their first or last meter differs.

Write the function `countGroups(a, t)` (in Python and C: `count_groups`) that returns the count.
