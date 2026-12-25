## Problem

**Add up how long every student waits for the students nearer to the way out.**

```text
Input       Output
5           4
3 1 4 2 5
```

The times 3, 1, 4, 2, 5 give leaving times 3, 3, 4, 4, 5.

## Understand The Problem

- Student 1 is next to the way out and never waits.
- A student cannot pass a student who is still writing.
- Walking takes no time.

> **Note:** The total can be far above 32 bits.

## Coming Up With The Solution

### Example 1: one slow student

With times 2, 7, 3, 5 the students leave at 2, 7, 7, 7. The waits are 0, 0, 4 and 2, so the total is 6.

**Why this example?** The last student waits although the one in front of her finished earlier.

### Brute force

For each student check everyone in front. This is quadratic.

### Optimal

A student leaves when the latest of the students from the way out up to her has finished. That is the maximum of `t[1..i]`. Keep this maximum while moving towards the wall and add `maximum - t[i]` for each student.

## Writing The Solution

Read the input, call `totalWaiting`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:single-aisle-exam-row-waiting-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: comparing only with the student directly in front.

**"Blocked by anyone before me" means a prefix maximum.**
