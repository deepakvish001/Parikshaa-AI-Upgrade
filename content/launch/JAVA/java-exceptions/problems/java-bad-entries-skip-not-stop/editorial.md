## Problem

**How do you check many slips, reject the bad ones completely and still finish the job?**

```text
Input         Output
3 3           line 2: room
1:500,2:300   accepted 2
3:100,4:50    total 1050
3:250         rooms 500 300 250
```

Slip 1 adds 500 and 300. Slip 2 has room 4 of 3, so nothing of it is added. Slip 3 adds 250. The total is 1050.

## Understand The Problem

- One slip is one unit: all of its items count, or none do.
- The reason is that of the first bad item from the left.
- An empty item between or after commas is a `format` error.

> **Note:** the order of the three checks fixes the reason when more than one thing is wrong.

## Coming Up With The Solution

### Example 1: a good start, a bad end

Take `R = 2` and the slip `1:100,2:x`. The first item is good, so it is put aside in a list. The second fails at the amount and throws with the message `amount`. Control jumps to the `catch`, the list is thrown away, and room 1 is still unchanged. The loop moves to the next slip.

**Why this example?** the first item is fine, yet it must not be counted.

### Brute force

Check each item with functions that answer yes or no, keep the first reason, then walk the slip again to add. It is correct, but the same parsing is written twice.

### Optimal

Loop over the slips and put a `try` inside the loop. Split the slip with `split(",", -1)` so that empty items are kept. For each item check the colon, the room and the amount, and throw `IllegalArgumentException` with the reason. Collect the pairs in a list. Add them to `paid` only after the last item passed. The `catch` records the message.

## Writing The Solution

Read the input, call `enter`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total length) and the extra space is O(n).

Common mistake: adding each item as soon as it is read, using `split(",")` which drops the last empty item, or wrapping the whole loop in one `try`.

**Validate the whole record first, then change the data.**
