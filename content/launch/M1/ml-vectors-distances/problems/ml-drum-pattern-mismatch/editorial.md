## Problem

**Count the beats where the student's code is not the teacher's, and say which part of all beats that is.**

```text
Input             Output
2                 3 0.375000
8                 0 0.000000
1 0 2 0 1 1 2 0
1 0 2 1 1 0 2 3
3
5 5 5
5 5 5
```

Beats 4, 6 and 8 differ, so 3 beats out of 8 are missed, a share of 0.375.

## Understand The Problem

- Beats are compared place by place, never as a heap of strokes.
- Silence is a code like any other.
- The share is always from 0 to 1, because `n` counts every beat.

> **Note:** One minus this share is the accuracy of a classifier: the labels are codes too, and a guess is simply right or wrong.

## Coming Up With The Solution

### Example 1: five beats

Teacher 1, 0, 7, 0, 2 and student 1, 3, 2, 0, 2. The beats say same, different, different, same, same. Two are missed, and 2 of 5 is 0.4.

**Why this example?** The gaps between the codes are 3 and 5, so adding them would claim 8 misses in 5 beats.

### Brute force

Walk over the beats with a counter and compare. It is right and takes one step for each beat; with 100,000 beats Python's loop is the slow part.

### Optimal

Compare the two arrays in one step. The result holds a yes or a no for each beat, and counting the yes values gives the number of misses. Divide by `n` at the end.

## Writing The Solution

Read the input, call `beats_missed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Subtracting the codes. The answer then depends on which number was given to which stroke, and the numbers are only names.

**For names ask "same or not", never "how far".**
