A lane has `n` meters in a row, and meter `i` has a sanctioned load of `a[i]` watts. A **group** is one or more meters next to each other.

The board gives a group a **common block**: the largest number of watts that divides every load of the group. Its **score** is that common block multiplied by the number of meters in the group. A group gets a bulk contract when its score is **at least `T`**.

**Count the groups that get a bulk contract.** Two groups are different when their first or last meter differs.

Write the function `countGroups(a, t)` (in Python and C: `count_groups`) that returns the count.
