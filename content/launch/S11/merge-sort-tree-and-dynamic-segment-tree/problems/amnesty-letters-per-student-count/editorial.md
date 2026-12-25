## Problem

**Count the amnesty letters sent so far to a range of roll numbers.**

```text
Input            Output
5 7              4
50 20 80 50 10   3
1 1 5 60         3
1 1 4 40
3 1 5
2 5 90
1 4 5 30
3 4 5
3 1 3
```

At cap 60 only the fine of 80 goes down. At cap 40 the fines 50, 60 and 50 of students 1, 3 and 4 go down. That is four letters. Later cap 30 reaches student 4 and the new total of student 5.

## Understand The Problem

- A letter is sent only when a fine really goes down.
- A new total sends no letter and removes none.
- A question adds the letters of all students in the range.

> **Note:** An amnesty with c equal to a fine does nothing for that student.

## Coming Up With The Solution

### Example 1: one block of four students

A block holds fines 9, 4, 9, 2. An amnesty at 6 changes only the two nines, because the next largest fine is 4. So the block gains 2 letters and becomes 6, 4, 6, 2 without visiting anyone. When we later go below, only the halves whose largest fine was 9 receive one waiting letter each.

**Why this example?** The letters belong to the largest fines only, and both halves happen to hold one.

### Brute force

Walk over the range in every event. With 30000 events on 30000 students that is about 900 million steps.

### Optimal

Keep in each node the largest fine, the number of students with it, the strictly second largest, and the letters sent below. If c is at least the largest, nothing happens. If c is strictly above the second largest, only the largest fines change: add their number to the letters, replace the largest by c, and remember one waiting letter. Otherwise go down. When pushing down, first take the larger of the two child maxima. Only children with that value held the block's largest fines, so only they take the new value and the waiting letters. A new total pushes down along its path, writes the leaf and rebuilds, and the letters stored there remain. Capping only merges distinct values, so the total number of deeper walks stays small.

## Writing The Solution

Read the input, call `letterCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:amnesty-letters-per-student-co-run]]

The time complexity is O((n + q) log² n) and the extra space is O(n).

Common mistake: handing the waiting letters to both children.

**A lazy count that belongs to the maximum must follow only the maximum.**
