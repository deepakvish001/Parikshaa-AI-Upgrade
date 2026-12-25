`n` fishing boats are tied side by side at a jetty. Boat `i` flies a flag with the code `a[i]`. When some neighbouring boats go out as one group, the harbour writes down their **group number**: the bitwise OR of all their codes.

A group is **matching** if its group number is equal to **the number of boats in it**.

**Count the matching groups.** A group is any non-empty run of neighbouring boats. Runs at different places are different groups, even with the same codes.

Write the function `matchingGroups(a)` (in Python and C: `matching_groups`) that returns this count.
