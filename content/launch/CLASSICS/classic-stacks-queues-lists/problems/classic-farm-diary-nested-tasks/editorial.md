## Problem

**Print the work codes in the order where each side list comes right after its owner.**

```text
Input               Output
6                   10 20 40 50 60 30
10 20 30 40 50 60
2 3 0 5 0 0
0 4 0 0 6 0
```

Entry 1 gives 10 and entry 2 gives 20. Entry 2 has a side list, so 40 and 50 come next, then 60 from the side list of entry 5, and only then 30.

## Understand The Problem

- `after[i]` stays in the same list, and `side[i]` goes one level down.
- A link `0` means there is nothing there.
- The entry numbers are not in order, so you must follow the links.

> **Note:** Side lists can be nested as deep as the number of entries, so a plain recursion may run out of stack.

## Coming Up With The Solution

### Example 1: two levels of side lists

Take entry 1 with side entry 2 and after entry 3, and give entry 2 a side entry 4 and an after entry 5. We write 1 and save 3. We write 2 and save 5. We write 4, which ends its list, so we pop 5. After 5 we pop 3.

**Why this example?** Two entries wait at the same time, and they must come back in the reverse order. That is why a stack fits.

### Brute force

Write the main list, then search for an entry whose side list is not inserted yet, insert it, and search again from the start. With 50000 entries this can take more than a billion steps.

### Optimal

Move along the links one entry at a time. If the entry has a side list, push its after entry on a stack and step into the side list. Otherwise step to the after entry. If there is none, pop the last saved entry. Every entry is visited once. An interviewer may then ask you to change the links themselves instead of printing.

## Writing The Solution

Read the input, call `flattenDiary`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-farm-diary-nested-task-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: saving the return place in a single variable. It works for one level and loses the outer list as soon as side lists are nested.

**Go deep first, and keep the way back on a stack.**
