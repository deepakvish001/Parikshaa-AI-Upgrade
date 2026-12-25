## Problem

**Which slip is the newest one for every member and book pair?**

```text
Input           Output
1               3 1:10 2:20 3:5
3
ravi atlas 10
sana atlas 20
ravi comics 5
```

The three slips name three different pairs, because a pair changes when either the member or the book changes, so all three stay.

## Understand The Problem

- Two slips are repeats when both `member` and `book` match.
- The fine and the slip number do not decide whether slips repeat.
- The rows that stay keep their order.

> **Note:** the newest slip is the last one in the table, not the one with the biggest fine.

## Coming Up With The Solution

### Example 1: a fine that goes down

Slips are: 1 meena poems 40, 2 meena maps 15, 3 meena poems 0. The pair meena and poems appears twice, so slip 1 is out and slip 3 stays with fine 0. Slip 2 is alone and stays. The answer is slips 2 and 3.

**Why this example?** the newer value is smaller, so picking the largest fine would be wrong.

### Brute force

Walk through the slips and store in a dictionary, for every pair, the number of the latest row seen. A later slip overwrites the earlier one. Then print the stored rows sorted by slip number. This is linear and simple, but it is a loop you have to write.

### Optimal

`drop_duplicates` compares rows only on the columns in `subset`. With `keep="last"` the copy that survives is the lowest one in the table, which here is the newest. The rows that survive are not moved, so they are already in slip order.

## Writing The Solution

Read the input, call `latest_slips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: leaving `keep` at its default, which keeps the first and therefore the oldest slip.

**Always say two things: which columns make a repeat, and which copy stays.**
