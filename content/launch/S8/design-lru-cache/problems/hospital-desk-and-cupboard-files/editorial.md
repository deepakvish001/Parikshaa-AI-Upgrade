## Problem

**Say where each opened file was, while keeping the desk and the cupboard within their room.**

```text
Input         Output
2 1 6         0 0 0 2 2 2
7 8 9 7 8 9
```

7, 8 and 9 come from the record room, and 7 moves to the cupboard. Opening 7 again answers 2 and 8 moves down. Then 8 is in the cupboard, so it also answers 2, and so does 9 after it.

## Understand The Problem

- The answer describes the place before the file is moved.
- The desk drops into the cupboard, and the cupboard drops into the record room.
- A file from the cupboard leaves it before the desk pushes one down.

> **Note:** Opening a file that is on the desk moves nothing else.

## Coming Up With The Solution

### Example 1: a swap between two places

With one place each, open 3 then 4. File 3 moves to the cupboard. Open 3 again: the answer is 2, it goes to the desk and 4 moves to the cupboard.

**Why this example?** It shows that the cupboard place is free before the desk pushes a file down.

### Brute force

Keep two lists and search them for every opening. With 25000 places each this is over a billion steps.

### Optimal

Keep one ordered map for the desk and one for the cupboard. Remove the file from whichever map has it, add it to the newest end of the desk. If the desk is too big, move its oldest to the newest end of the cupboard. If the cupboard is too big, drop its oldest.

## Writing The Solution

Make one `FileDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

[[visual:hospital-desk-and-cupboard-fil-run]]

The time complexity is O(q) and the extra space is O(d + c).

Common mistake: forgetting to remove the file from the cupboard, or not refreshing a file that is already on the desk.

**Two levels are just two ordered maps, one feeding the other.**
