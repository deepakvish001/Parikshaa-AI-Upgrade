**Count the matching groups.**

- There are `n` boats side by side. Boat `i` has the code `a[i]`.
- A group is any non-empty run of neighbouring boats.
- Its **group number** is the bitwise OR of all their codes.
- A group is **matching** if its group number is equal to **the number of boats in it**.
- Runs at different places are different groups, even with the same codes.

Write the function `matchingGroups(a)` (in Python and C: `matching_groups`) that returns this count.
