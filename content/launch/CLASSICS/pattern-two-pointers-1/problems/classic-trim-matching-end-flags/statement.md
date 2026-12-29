Shorten a string by cutting matching letters from both ends as often as you like. The row of flags is the string `s`, one letter for each flag. In one move:

Choose a letter. Take off a group of flags from the **left end** and a group from the **right end**. Each group must have at least one flag, the two groups must not share a flag, and **every flag in both groups has the chosen letter**.

**Find the smallest number of flags that can be left.**

Write the function `shortestRow(s)` (in Python and C: `shortest_row`) that returns this number.
