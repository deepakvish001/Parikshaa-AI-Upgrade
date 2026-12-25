## Problem

**For each question find the number written once on a sorted page where all others are written twice.**

```text
Input                   Output
2                       8
9 3 3 5 5 8 9 9 12 12   4
3 4 7 7                 8
3
1 2 1
```

Day 1 is `3 3 5 5 8 9 9 12 12`, where only 8 is alone. Day 2 is `4 7 7`, where 4 is alone.

## Understand The Problem

- A page is sorted, so the two copies of a number are next to each other.
- Its size is always odd.
- The same page can be asked many times.

> **Note:** The page is already in memory, so only the search costs time for each question.

## Coming Up With The Solution

### Example 1: a page of seven tokens

Take `2 2 3 3 7 9 9`. The indexes start at 0. The middle is 3, made even it is 2. Index 2 and 3 both hold 3, so the single is right of them: lo becomes 4. Now the middle is 5, made even 4. Index 4 holds 7 and index 5 holds 9, so hi becomes 4. The answer is 7.

**Why this example?** It shows one step to the right and one step that keeps the middle.

### Brute force

Read the whole page for each question and count the numbers. A page of 80000 numbers asked 40000 times needs billions of steps.

### Optimal

Before the single, a pair sits at indexes (even, odd). After the single, every pair is shifted by one and starts at an odd index. So at an even middle, if the next element is equal, the single is further right. Otherwise it is at the middle or to the left. Each step halves the range, so one question takes O(log k).

## Writing The Solution

Read the input, call `lonelyToken`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mess-token-without-par-run]]

The time complexity is O(q log k) and the extra space is O(1).

Common mistake: forgetting to make the middle even before comparing it with its right neighbour.

**One extra element flips the parity of all pairs after it.**
