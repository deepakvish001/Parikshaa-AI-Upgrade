## Problem

**Turn a talk with roles into one row of numbers, with marks where the speaker changes.**

```text
Input                 Output
2                     0 1 11 12 4 2 20 21 22 23 4 3
2 1                   0 1 15 4 2 30 31 4 3 40 4
2 11 12
customer 3 20 21 22
customer 1 23
3 0
1 11
system 1 15
customer 2 30 31
agent 1 40
```

No system turn came, so the default 11 12 goes in front. Ids 20 to 23 are one customer block though they came in two turns. The answer is opened, so the row ends with 3.

## Understand The Problem

- A system turn with no ids is still there, so the default is not used.
- Marks are added where the role changes, not at every turn.
- An opened answer has no end mark.

> **Note:** A model learns from rows of exactly this shape. If the marks differ even a little when it is used, its answers get worse.

## Coming Up With The Solution

### Example 1: a short complaint

Default 50, turns agent 60 and agent 61, open. Add the system turn: 0 1 50 4. The agent block begins with 3, then 60, then 61. It stays open, so the row is 0 1 50 4 3 60 61.

**Why this example?** The last block is already the agent's, which is the case where a second mark is easily added by mistake.

### Brute force

Collect the blocks first and then write them out number by number. It is fast enough; it only needs a special case for the open end.

### Optimal

Complete the list before writing: put the system turn in front if it is missing, and add an empty agent turn if the answer is opened. Then one walk is enough. When the role changes, close the old block and write the new mark. The last end mark is written only for a closed row. Join all pieces once at the end.

## Writing The Solution

Read the input, call `talk_row`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total ids) and the extra space is O(total ids).

Common mistake: Closing the opened answer with the end mark. The model then sees a finished answer and has nothing to say.

**Marks belong where the speaker changes, and an open answer stops right where the agent begins to speak.**
