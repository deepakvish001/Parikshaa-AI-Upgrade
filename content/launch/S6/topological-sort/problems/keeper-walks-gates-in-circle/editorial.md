## Problem

**Follow the keeper's forward walk and report the rounds and the opening order.**

```text
Input   Output
4 2     2
2 1     2 4 1 3
4 3
```

Gate 1 waits for gate 2, so he first opens 2. Gate 3 waits for 4, so next he opens 4. Gates 1 and 3 are behind him, and he takes them on round 2.

## Understand The Problem

- The position of the keeper is the last gate he opened.
- A gate freed ahead of him can be opened in this round.
- A gate freed behind him waits until he comes around again.

> **Note:** A freed gate is compared with the gate that freed it last, which is where the keeper stands.

## Coming Up With The Solution

### Example 1: one gate freed ahead, one behind

Take 3 gates with rules `2 1` and `2 3`. Round 1 opens 2, then 3, which is ahead. Gate 1 is behind, so round 2 opens it. The answer is 2 rounds, order 2 3 1.

**Why this example?** Both gates are freed at the same moment, yet they are opened in different rounds. A plain smallest-first order would give 2 1 3.

### Brute force

Walk gate by gate and check each one. With a chain that goes backwards, every round opens one gate, so 100000 rounds of 100000 gates.

### Optimal

Keep one min-heap of ready gates ahead and one for gates behind. Pop from ahead. When opening `g` frees `v`, put `v` ahead if `v > g`, else behind. When ahead is empty, swap the heaps and add a round. If fewer than `n` gates are opened, there is a circle.

## Writing The Solution

Read the input, call `keeperRounds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:keeper-walks-gates-in-circle-run]]

The time complexity is O((n + m) log n) and the extra space is O(n + m).

Common mistake: using one heap, which lets the keeper walk backwards for free.

**Splitting ready items by the current position turns a circular walk into two heaps.**
