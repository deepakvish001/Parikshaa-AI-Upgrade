## Problem

**Answer each look with the 10 newest visible notices.**

```text
Input   Output
3 6     2 1
2 1 2   3
1 2
1 1
1 3
4 1
4 3
```

Student 1 follows 2, so notices 1 and 2 are visible and notice 3 is not. Newest first gives `2 1`.

## Understand The Problem

- Notice numbers grow with time.
- The screen depends on who is followed at the moment of the look.
- Your own notices are always visible.

> **Note:** Follow and unfollow touch only a set, never any stored notice.

## Coming Up With The Solution

### Example 1: a follow reveals old notices

Student 5 posts notices 1 and 2. Student 4 looks and sees nothing. Student 4 follows 5 and looks again: now the screen is `2 1`. After an unfollow it is empty again.

**Why this example?** It shows that nothing can be copied into a reader's box at the time of posting.

### Brute force

Keep one log and read it backwards until 10 visible notices are found. A reader whose friends never post scans the whole log every time.

### Optimal

Each student's notices are already sorted, because numbers only grow. The screen is the merge of at most 101 such lists. Put the last notice of each list in a max-heap. Pop the largest, push the one before it from the same list, and stop after 10 pops. The work depends on the number of followed students, not on how many notices exist.

## Writing The Solution

Read the input, call `feed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-latest-ten-feed-run]]

The time complexity is O(q · (f + 10 log f)), f ≤ 101 lists a look and the extra space is O(q + n).

Common mistake: keeping follows in a list, so a repeated follow shows the same notices twice.

**To get the newest few of many sorted lists, merge from the ends and stop early.**
