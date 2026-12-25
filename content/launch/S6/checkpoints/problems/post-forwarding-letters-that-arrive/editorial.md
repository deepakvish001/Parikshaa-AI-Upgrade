## Problem

**Count the letters that are delivered and find the largest number of forwards among them.**

```text
Input             Output
8                 6 3
0 1 2 2 6 5 1 4
```

Offices 1, 2, 3, 4, 7 and 8 all lead to office 1, which delivers. Office 8 needs 3 forwards. Offices 5 and 6 only send to each other.

## Understand The Problem

- `to[i] = 0` means office `i` delivers.
- One letter starts at every office, so we count offices.
- A letter posted at a delivering office makes 0 forwards.

> **Note:** A letter that enters a loop never leaves it, because each office has only one rule.

## Coming Up With The Solution

### Example 1: one chain and one loop

Take 5 offices with rules 0, 1, 2, 5, 4. Office 1 delivers. Office 2 sends to 1, so it needs 1 forward, and office 3 needs 2. Offices 4 and 5 form a loop. The answer is 3 letters and 2 forwards.

**Why this example?** It has both kinds of letters, so you see what must be counted and what must be left out.

### Brute force

Follow each letter for at most n forwards. A chain of 100000 offices makes about 5 billion steps, which is far too slow.

### Optimal

Do not walk forward from every office. Walk backwards from the ends. For each office keep the list of offices that send to it. All offices with `to = 0` start the queue at level 0. Every office found from one of them sits one level higher. The queue size at the end is the number of delivered letters. Offices in loops are never found, so no loop check is needed.

## Writing The Solution

Read the input, call `deliveredLetters`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:post-forwarding-letters-that-a-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: counting only the offices that forward, and leaving out the ones that deliver their own letter.

**When every node has one arrow, search backwards from the places where the walk stops.**
