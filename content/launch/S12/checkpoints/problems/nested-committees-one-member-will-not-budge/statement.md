A motion in parliament passes through nested committees. It is written as one string, an **item**:

- `0` or `1` is one member, who votes no or yes;
- `k(item,item,...)` is a committee. It votes yes if **at least `k`** of its items are yes, and no otherwise.

For example, `2(1,0,2(0,0))` is a committee that needs 2 yes votes out of three items. The third item is a smaller committee.

The whole string is the outermost committee, and its vote is the result. A whip wants the result to become the **opposite**. He can change the votes of members, one change per member.

**Find the current result and the fewest members he must change. Then, for every member in the order written, find the fewest changes needed if that one member refuses to change, or `-1` if it becomes impossible.**

Write the function `lockedChanges(motion)` (in Python and C: `locked_changes`) that returns the result, the fewest changes, and the list of answers.
