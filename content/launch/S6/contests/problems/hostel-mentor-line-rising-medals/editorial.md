## Problem

**Find the longest line down the mentor tree with strictly rising medals, and how many students can end it.**

```text
Input         Output
6             3 1
5 7 3 9 4 6
1 1 2 3 3
```

In sample 1 the medals 5, 7, 9 rise along students 1, 2, 4. No other chain has 3 rising students.

## Understand The Problem

- A line always follows mentor links, one step each.
- It may begin anywhere, not only at the captain.
- Equal medals break the line.

> **Note:** Count students at the back of a longest line, not lines or members. Each student has only one way forward, so each ends at most one longest line.

## Coming Up With The Solution

### Example 1: a line that restarts

Take medals 8, 2, 5, 6 where each student is mentored by the one before. Student 1 has a line of 1. Student 2 has fewer medals, so his line is 1. Student 3 gets 2 and student 4 gets 3. The answer is 3 1.

**Why this example?** The best line does not include the captain at all.

### Brute force

From every student walk forward while the medals fall. One long chain of 100000 students takes about 5 billion steps.

### Optimal

The line ending at student `i` can only continue through his mentor. If `a_i` is larger than the mentor's medals, it is the mentor's best line plus one, otherwise it is just `i`. A mentor has a smaller number, so one pass from 2 to n has every value ready. Take the maximum and count how often it appears.

## Writing The Solution

Read the input, call `risingLine`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hostel-mentor-line-rising-meda-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: passing the running length down even when the medals do not rise, or keeping only lines that begin at the captain.

**A downward chain in a tree is built from the parent's answer, one step at a time.**
