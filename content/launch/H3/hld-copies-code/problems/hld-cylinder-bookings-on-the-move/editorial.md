## Problem

**Build the right rows from pages and messages that arrive in any order, and say which messages are still needed.**

```text
Input     Output
16        copy not done
put 1 2   missing 5
put 2 1   switched
put 3 4   1=5 3=4
start
read 2
land 1
put 1 5
del 2
send 4
read 2
switch
land 2
switch
send 5
switch
show
```

The page brings key 2, and its delete is change 5. A switch without change 5 would keep a booking that was cancelled.

## Understand The Problem

- A page is a photo of the past. It is true for the moment of reading only.
- A message can be late, double or lost. Its number never changes.
- The switch is safe when all pages have landed and no number is missing.

> **Note:** The old server serves everybody until the switch, so a `missing` answer costs only a little time.

## Coming Up With The Solution

### Example 1: a delete that is faster than the page

Change 1 puts key 4. The move starts with `start` 1. A page is read with key 4, number 1. Then change 2 deletes key 4, and its message arrives first. Store key 4 as deleted by 2. Now the page lands with number 1. It is smaller than 2, so nothing happens.

**Why this example?** If the delete had left no trace, the page would look like a new row, and the cancelled booking would live again.

### Brute force

Keep each arrival in a pile and search it for the newest news of each key. It is right, but it reads the whole pile for every look.

### Optimal

One table from key to number and value, where a delete is a value too. One rule for pages, messages and direct changes: the larger number wins. Since the rule does not care about order or repeats, nothing else has to be handled. A separate set holds the numbers that messages brought; `missing` walks from `start + 1` to `last` and reports the rest.

## Writing The Solution

Make one `NewServer`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) per row or message; rows() sorts and the extra space is O(keys + changes).

Common mistake: Checking only for gaps between the numbers that came. When the last message is lost there is no gap, and the switch loses a booking without a word.

**Let every row carry the number of its change, and the order of arrival stops to matter.**
